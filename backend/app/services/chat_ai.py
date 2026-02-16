
import os
import time
import google.generativeai as genai
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.trek import Trek
from app.core.config import settings
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Gemini
try:
    from dotenv import load_dotenv
    load_dotenv()
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    model = genai.GenerativeModel('gemini-2.5-flash')
except Exception as e:
    logger.error(f"Failed to initialize Gemini: {e}")
    model = None

class ChatService:
    async def get_trek_context(self, db: AsyncSession) -> str:
        """
        Fetches all treks and formats them into a concise text context.
        """
        result = await db.execute(select(Trek))
        treks = result.scalars().all()
        
        context_parts = ["Here are the available treks in our database:"]
        
        for trek in treks:
            options_summary = ", ".join([opt['name'] for opt in (trek.options or [])])
            line = (
                f"- {trek.name} ({trek.region}): {trek.difficulty} difficulty, {trek.duration_days} days. "
                f"Max Altitude: {trek.max_altitude_meters}m. Price: NPR {trek.price_npr}. "
                f"Best Season: {trek.best_season}. Options: {options_summary}. "
                f"Description: {trek.description[:100]}..."
            )
            context_parts.append(line)
            
        return "\n".join(context_parts)

    async def generate_response(self, message: str, history: list, db: AsyncSession) -> str:
        """
        Generates a response using Gemini with trek context.
        """
        if not model:
            return "I apologize, but my AI brain is currently offline. Please try again later."
            
        try:
            # 1. Get Context
            context = await self.get_trek_context(db)
            
            # 2. Construct System Prompt
            system_prompt = (
                "You are the expert trekking guide for 'Smart Trek Nepal'. "
                "Your goal is to help users find the perfect trek based on their needs. "
                "You have access to the following real-time database of treks:\n\n"
                f"{context}\n\n"
                "Rules:\n"
                "1. ONLY recommend treks from this list.\n"
                "2. Be enthusiastic, helpful, and concise.\n"
                "3. Mention prices in NPR.\n"
                "4. Stick to the provided data.\n"
            )
            
            full_prompt = f"{system_prompt}\n\nUser Question: {message}"
            
            # Retry Logic with Exponential Backoff
            max_retries = 3
            base_delay = 2 # seconds
            
            for attempt in range(max_retries):
                try:
                    response = model.generate_content(full_prompt)
                    return response.text
                except Exception as e:
                    error_msg = str(e)
                    # Check for rate limit errors
                    if "429" in error_msg or "Resource has been exhausted" in error_msg:
                        if attempt < max_retries - 1:
                            sleep_time = base_delay * (2 ** attempt)
                            logger.warning(f"Rate limit hit. Retrying in {sleep_time}s...")
                            time.sleep(sleep_time)
                            continue
                    # Check for "Overloaded" errors (often 503 from Gemini)
                    if "503" in error_msg or "Overloaded" in error_msg:
                         if attempt < max_retries - 1:
                            sleep_time = base_delay * (2 ** attempt)
                            logger.warning(f"Model overloaded. Retrying in {sleep_time}s...")
                            time.sleep(sleep_time)
                            continue
                            
                    raise e
            
        except Exception as e:
            error_msg = str(e)
            logger.error(f"Error generating AI response after retries: {error_msg}")
            
            if "429" in error_msg or "Resource has been exhausted" in error_msg:
                return "❄️ Brr! Our AI guide is strictly rate-limited right now. Please try using the Recommendation Wizard for instant results!"
            
            return "I'm having a bit of trouble connecting to the mountains right now. Please ask again!"

chat_service = ChatService()
