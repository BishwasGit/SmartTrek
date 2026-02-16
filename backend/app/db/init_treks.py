from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.trek import Trek, DifficultyLevel

# Authentic Data from Nepal Trekking Planner & similar sources
# Prices converted to NPR (approx 1 USD = 135 NPR)
INITIAL_TREKS = [
    {
        "name": "Everest Base Camp Short Trek",
        "slug": "everest-base-camp-short",
        "region": "Everest",
        "description": "A rapid 11-day adventure to the base of the world's highest peak. Perfect for physically fit trekkers with limited time. Highlights include the flight to Lukla, Namche Bazaar, Tengboche Monastery, and Kala Patthar viewpoint.",
        "difficulty": DifficultyLevel.HARD,
        "duration_days": 11,
        "max_altitude_meters": 5545,  # Kala Patthar
        "best_season": "Spring,Autumn",
        "image_url": "/everest/b160822010-banner-size.jpg",
        "price_npr": 145000,
        "options": [
            {
                "name": "Budget Trek",
                "price": 110000,
                "duration": 11,
                "description": "Essential services only. Includes guide, permits, and basic teahouse accommodation. Meals and porter not included.",
                "features": ["Professional Guide", "Permits Included", "Basic Accommodation"],
                "itinerary": [
                    {"day": 1, "title": "Flight to Lukla & Trek to Phakding", "desc": "Fly to Lukla (2860m) and trek to Phakding (2610m)."},
                    {"day": 2, "title": "Trek to Namche Bazaar", "desc": "Trek along Dudh Koshi river to Namche (3440m)."},
                    {"day": 3, "title": "Acclimatization Day", "desc": "Hike to Everest View Hotel for acclimatization."},
                    {"day": 4, "title": "Trek to Tengboche", "desc": "Visit the famous monastery at 3860m."},
                    {"day": 5, "title": "Trek to Dingboche", "desc": "Trek to 4410m via Pangboche."},
                    {"day": 6, "title": "Acclimatization Day", "desc": "Hike to Nangkartshang Peak."},
                    {"day": 7, "title": "Trek to Lobuche", "desc": "Trek past Thukla Pass to 4940m."},
                    {"day": 8, "title": "Trek to Gorakshep & EBC", "desc": "Reach Base Camp (5364m) and return to Gorakshep."},
                    {"day": 9, "title": "Kala Patthar & Pheriche", "desc": "Sunrise at Kala Patthar (5545m) and descend."},
                    {"day": 10, "title": "Trek to Namche", "desc": "Descend back to Namche Bazaar."},
                    {"day": 11, "title": "Trek to Lukla", "desc": "Final trek day."}
                ]
            },
            {
                "name": "Standard Package",
                "price": 145000,
                "duration": 11,
                "description": "Full service trek. Includes flights to Lukla, guide, porter, all meals, and standard teahouse accommodation.",
                "features": ["Lukla Flights", "Guide & Porter", "All Meals", "Standard Lodges"],
                "itinerary": [
                     {"day": 1, "title": "Flight to Lukla & Trek to Phakding", "desc": "Scenic flight and short trek."},
                    {"day": 2, "title": "Trek to Namche Bazaar", "desc": "Steep ascent to the Sherpa capital."},
                    {"day": 3, "title": "Acclimatization Day", "desc": "Explore Khumjung and Everest View."},
                    {"day": 4, "title": "Trek to Tengboche", "desc": "Spiritual center of Khumbu."},
                    {"day": 5, "title": "Trek to Dingboche", "desc": "Views of Ama Dablam."},
                    {"day": 6, "title": "Acclimatization Day", "desc": "Essential for high altitude success."},
                    {"day": 7, "title": "Trek to Lobuche", "desc": "Memorials and glaciers."},
                    {"day": 8, "title": "Everest Base Camp", "desc": "The foot of the world's highest peak."},
                    {"day": 9, "title": "Kala Patthar & Pheriche", "desc": "Best views of Everest."},
                    {"day": 10, "title": "Trek to Namche", "desc": "Long descent to thicker air."},
                    {"day": 11, "title": "Trek to Lukla", "desc": "Celebration of the journey."}
                ]
            },
            {
                "name": "Heli Return Premium",
                "price": 280000,
                "duration": 9,
                "description": "Trek up to Base Camp and fly back by Helicopter from Gorakshep. Avoids the walk back and saves time.",
                "features": ["Heli Return", "Luxury Lodges (lower)", "Guide & Porter", "All Meals"],
                "itinerary": [
                     {"day": 1, "title": "Flight to Lukla & Trek to Phakding", "desc": "Luxury lodge accommodation."},
                    {"day": 2, "title": "Trek to Namche Bazaar", "desc": "Stay at Yeti Mountain Home."},
                    {"day": 3, "title": "Acclimatization Day", "desc": "Comfortable exploration."},
                    {"day": 4, "title": "Trek to Tengboche", "desc": "Visit monastery."},
                    {"day": 5, "title": "Trek to Dingboche", "desc": "Ama Dablam views."},
                    {"day": 6, "title": "Acclimatization Day", "desc": "Rest and hike."},
                    {"day": 7, "title": "Trek to Lobuche", "desc": "High altitude lodge."},
                    {"day": 8, "title": "Everest Base Camp", "desc": "Reach the goal!"},
                    {"day": 9, "title": "Heli Fly Out", "desc": "Fly from Gorakshep directly back to Kathmandu by Helicopter. Ultimate finish!"}
                ]
            }
        ]
    },
    {
        "name": "Everest Gokyo Lakes Trek",
        "slug": "everest-gokyo-lakes",
        "region": "Everest",
        "description": "A stunning alternative to EBC, taking you to the turquoise Gokyo Lakes and Gokyo Ri for panoramic views of Everest, Lhotse, Cho Oyu, and Makalu.",
        "difficulty": DifficultyLevel.HARD,
        "duration_days": 12,
        "max_altitude_meters": 5357, # Gokyo Ri
        "best_season": "Spring,Autumn",
        "image_url": "/everest/49154534931_74c5ca3775_k.jpg",
        "price_npr": 150000,
        "options": [
            {
                "name": "Standard Trek",
                "price": 150000,
                "duration": 12,
                "description": "Standard lodge trek via Dole and Machhermo.",
                "features": ["Lukla Flights", "Guide", "Meals & Lodge"],
                "itinerary": [
                    {"day": 1, "title": "Fly to Lukla", "desc": "Trek to Phakding."},
                    {"day": 2, "title": "Trek to Namche", "desc": "Ascent."},
                    {"day": 3, "title": "Acclimatization", "desc": "Namche."},
                    {"day": 4, "title": "Trek to Dole", "desc": "Forests."},
                    {"day": 5, "title": "Trek to Machhermo", "desc": "Valley views."},
                    {"day": 6, "title": "Trek to Gokyo", "desc": "Lakes."},
                    {"day": 7, "title": "Gokyo Ri", "desc": "Sunrise."},
                    {"day": 8, "title": "Trek to Dole", "desc": "Return."},
                    {"day": 9, "title": "Trek to Namche", "desc": "Descend."},
                    {"day": 10, "title": "Trek to Lukla", "desc": "End."}
                ]
            }
        ]
    },
    {
        "name": "Annapurna Base Camp Trek",
        "slug": "annapurna-base-camp",
        "region": "Annapurna",
        "description": "A spectacular journey into the heart of the Annapurna sanctuary. Surrounded by Hiunchuli, Annapurna South, Annapurna I, and Machhapuchhre.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 10,
        "max_altitude_meters": 4130,
        "best_season": "Spring,Autumn",
        "image_url": "/annapurna/Trekking-around-the-Annapurna-region.-Himalayas-Nepal.jpg",
        "price_npr": 65000,
        "options": [
             {
                "name": "Backpacker Special",
                "price": 45000,
                "duration": 7,
                "description": "Guide-only service, fast pace from Jhinu Danda jeep post.",
                "features": ["Experienced Guide", "Permits", "Map"],
                "itinerary": [
                     {"day": 1, "title": "Drive to Jhinu & Trek to Chhomrong", "desc": "Jeep from Pokhara to Jhinu, trek up."},
                     {"day": 2, "title": "Trek to Himalaya", "desc": "Long day through bamboo forests."},
                     {"day": 3, "title": "Trek to ABC", "desc": "Machhapuchhre Base Camp to ABC."},
                     {"day": 4, "title": "Trek down to Bamboo", "desc": "Sunrise and descend."},
                     {"day": 5, "title": "Trek to Jhinu Danda", "desc": "Hot springs relax."},
                     {"day": 6, "title": "Drive to Pokhara", "desc": "Jeep back to city."}
                ]
            },
            {
                "name": "Standard Trek",
                "price": 65000,
                "duration": 10,
                "description": "Classic route via Ghorepani Poon Hill + ABC.",
                "features": ["Pokhara Transport", "Guide & Porter", "All Meals", "Comfortable Lodges"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Ulleri", "desc": "Jeep to Ulleri via Nayapul."},
                    {"day": 2, "title": "Trek to Ghorepani", "desc": "Rhododendron forests."},
                    {"day": 3, "title": "Poon Hill & Tadapani", "desc": "Sunrise view and forest trail."},
                    {"day": 4, "title": "Trek to Chhomrong", "desc": "Descend to river and climb."},
                    {"day": 5, "title": "Trek to Himalaya", "desc": "Bamboo and Dovan."},
                    {"day": 6, "title": "Trek to MBC", "desc": "Alpine scenery."},
                    {"day": 7, "title": "Trek to ABC", "desc": "Sanctuary sunrise."},
                    {"day": 8, "title": "Trek to Bamboo", "desc": "Rapid descent."},
                    {"day": 9, "title": "Trek to Jhinu", "desc": "Hot springs."},
                    {"day": 10, "title": "Drive to Pokhara", "desc": "End of trek."}
                ]
            }
        ]
    },
    {
        "name": "Langtang Valley Trek",
        "slug": "langtang-valley",
        "region": "Langtang",
        "description": "The valley of glaciers. A beautiful and culturally rich trek close to Kathmandu. Rebuilt and vibrant after the earthquake.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 7,
        "max_altitude_meters": 3870,
        "best_season": "Spring,Autumn",
        "image_url": "/langtang/langtang-valley-trek-5-days.jpg",
         "price_npr": 40000,
         "options": [
            {
                "name": "Standard Trek",
                "price": 40000,
                "duration": 7,
                "description": "Standard 7-day itinerary covering Kyanjin Gompa and Tserko Ri.",
                "features": ["Jeep Transport", "Guide", "Meals & Lodge"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Syabrubesi", "desc": "Scenic drive from Kathmandu."},
                    {"day": 2, "title": "Trek to Lama Hotel", "desc": "River valley trail."},
                    {"day": 3, "title": "Trek to Langtang Village", "desc": "Rebuilt village."},
                    {"day": 4, "title": "Trek to Kyanjin Gompa", "desc": "High alpine valley."},
                    {"day": 5, "title": "Tserko Ri Hike", "desc": "Viewpoint climb."},
                    {"day": 6, "title": "Trek to Lama Hotel", "desc": "Return journey."}
                ]
            }
        ]
    },
    {
        "name": "Langtang Gosaikunda Trek",
        "slug": "langtang-gosaikunda",
        "region": "Langtang",
        "description": "Combine the Langtang Valley with the sacred high-altitude lakes of Gosaikunda. A spiritually significant and scenically diverse trek.",
        "difficulty": DifficultyLevel.HARD,
        "duration_days": 13,
        "max_altitude_meters": 4610, # Laurebina Pass
        "best_season": "Spring,Autumn",
        "image_url": "/langtang/langtang-trek-complete-guide.jpgEMo.jpg",
        "price_npr": 60000,
        "options": [
            {
                "name": "Pilgrimage Trek",
                "price": 60000,
                "duration": 13,
                "description": "Trek via Langtang Valley to Gosaikunda lakes.",
                "features": ["Transport", "Guide", "Meals"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Syabrubesi", "desc": "Start."},
                    {"day": 2, "title": "Trek to Lama Hotel", "desc": "Valley."},
                    {"day": 3, "title": "Trek to Langtang", "desc": "Village."},
                    {"day": 4, "title": "Trek to Kyanjin", "desc": "Gompa."},
                    {"day": 5, "title": "Explorer Day", "desc": "Tserko Ri."},
                    {"day": 6, "title": "Trek to Lama Hotel", "desc": "Return."},
                    {"day": 7, "title": "Trek to Thulo Syabru", "desc": "Divert."},
                    {"day": 8, "title": "Trek to Shin Gompa", "desc": "Cheese factory."},
                    {"day": 9, "title": "Trek to Gosaikunda", "desc": "Lakes."},
                    {"day": 10, "title": "Trek to Gopte", "desc": "Pass crossing."},
                    {"day": 11, "title": "Trek to Kutumsang", "desc": "Ridge."},
                    {"day": 12, "title": "Trek to Chisapani", "desc": "Views."},
                    {"day": 13, "title": "Trek to Sundarijal", "desc": "Drive Ktm."}
                ]
            }
        ]
    },
    {
        "name": "Mardi Himal Trek",
        "slug": "mardi-himal",
        "region": "Annapurna",
        "description": "A hidden gem. Trek along the ridge for up-close views of Machhapuchhre (Fishtail) mountain.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 5,
        "max_altitude_meters": 4500,
        "best_season": "Spring,Autumn",
        "image_url": "/annapurna/images.jpeg",
        "price_npr": 35000,
        "options": [
             {
                "name": "Standard Trek",
                "price": 35000,
                "duration": 5,
                "description": "Short and scenic trek from Pokhara.",
                "features": ["Transport", "Guide", "Meals & Lodge"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Kande & Trek", "desc": "Forest camp."},
                    {"day": 2, "title": "Trek to Low Camp", "desc": "Ridge walk."},
                    {"day": 3, "title": "Trek to High Camp", "desc": "Mountain views."},
                    {"day": 4, "title": "Trek to Base Camp", "desc": "Sunrise and return."},
                    {"day": 5, "title": "Trek to Siding", "desc": "Drive to Pokhara."}
                ]
            }
        ]
    },
    {
        "name": "Ghorepani Poon Hill Trek",
        "slug": "ghorepani-poon-hill",
        "region": "Annapurna",
        "description": "The classic short trek famous for its sunrise view over the Dhaulagiri and Annapurna ranges. Great for beginners.",
        "difficulty": DifficultyLevel.EASY,
        "duration_days": 5,
        "max_altitude_meters": 3210,
        "best_season": "All Year",
        "image_url": "/ghandruk/1024px-Ghandruk_village.jpg",
        "price_npr": 30000,
        "options": [
             {
                "name": "Sunrise Special",
                "price": 30000,
                "duration": 5,
                "description": "Classic circuit via Ghorepani and Ghandruk.",
                "features": ["Transport", "Guide", "Meals & Lodge"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Ulleri", "desc": "Jeep ride."},
                    {"day": 2, "title": "Trek to Ghorepani", "desc": "Through rhododendron."},
                    {"day": 3, "title": "Poon Hill & Tadapani", "desc": "Sunrise view."},
                    {"day": 4, "title": "Trek to Ghandruk", "desc": "Gurung village."},
                    {"day": 5, "title": "Trek to Nayapul", "desc": "Drive to Pokhara."}
                ]
            }
        ]
    },
    {
        "name": "Manaslu Circuit Trek",
        "slug": "manaslu-circuit",
        "region": "Manaslu",
        "description": "A challenging and diverse trek around the world's eighth highest mountain. Experience rich Tibetan culture and spectacular mountain views.",
        "difficulty": DifficultyLevel.HARD,
        "duration_days": 14,
        "max_altitude_meters": 5160, # Larke Pass
        "best_season": "Spring,Autumn",
        "image_url": "/manaslu/Sunrise,_Manaslu.jpg",
        "price_npr": 85000,
        "options": [
             {
                "name": "Adventure Package",
                "price": 85000,
                "duration": 14,
                "description": "Complete circuit crossing Larke La pass.",
                "features": ["Restricted Permits", "Guide & Porter", "Jeep Transport", "Meals & Lodge"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Soti Khola", "desc": "Long drive."},
                    {"day": 2, "title": "Trek to Machha Khola", "desc": "River valley."},
                    {"day": 3, "title": "Trek to Jagat", "desc": "Entry point."},
                    {"day": 4, "title": "Trek to Deng", "desc": "Bamboo forests."},
                    {"day": 5, "title": "Trek to Namrung", "desc": "Mountain views start."},
                    {"day": 6, "title": "Trek to Samagaun", "desc": "Acclimatization."},
                    {"day": 7, "title": "Rest Day", "desc": "Manaslu Base Camp hike."},
                    {"day": 8, "title": "Trek to Samdo", "desc": "Tibetan village."},
                    {"day": 9, "title": "Trek to Dharmasala", "desc": "High camp."},
                    {"day": 10, "title": "Cross Larke La", "desc": "Pass day."},
                    {"day": 11, "title": "Trek to Bimthang", "desc": "Descent."},
                    {"day": 12, "title": "Trek to Tilije", "desc": "Forests."},
                    {"day": 13, "title": "Trek to Tal", "desc": "Waterfall."},
                    {"day": 14, "title": "Drive to Kathmandu", "desc": "Return journey."}
                ]
            }
        ]
    },
    {
        "name": "Manaslu Tsum Valley Trek",
        "slug": "manaslu-tsum-valley",
        "region": "Manaslu",
        "description": "Discover the hidden 'Beyul' valley of happiness. A sacred Himalayan pilgrimage valley with ancient monasteries.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 18,
        "max_altitude_meters": 3700,
        "best_season": "Spring,Autumn",
        "image_url": "/manaslu/10330744993_1f455cd8f0_4k.jpg",
        "price_npr": 95000,
        "options": [
            {
                "name": "Cultural Trek",
                "price": 95000,
                "duration": 18,
                "description": "Extended trek into Tsum Valley and Manaslu.",
                "features": ["Permits", "Guide", "Meals"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Soti Khola", "desc": "Start."},
                    {"day": 4, "title": "Enter Tsum Valley", "desc": "Restricted area."},
                    {"day": 8, "title": "Mu Gompa", "desc": "Highest point."},
                    {"day": 12, "title": "Rejoin Manaslu", "desc": "Circuit trail."},
                    {"day": 18, "title": "Return", "desc": "Drive back."}
                ]
            }
        ]
    },
    {
        "name": "Jomsom Muktinath Trek",
        "slug": "jomsom-muktinath",
        "region": "Mustang",
        "description": "A journey through the deepest gorge in the world to the windy valley of Jomsom and the sacred Muktinath temple.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 7,
        "max_altitude_meters": 3800,
        "best_season": "Spring,Autumn",
        "image_url": "/jomsom/muktinath-jomsom-trek.jpg",
        "price_npr": 50000,
        "options": [
             {
                "name": "Standard Trek",
                "price": 50000,
                "duration": 7,
                "description": "Flight + Trek combo.",
                "features": ["Flight", "Guide", "Meals & Lodge"],
                "itinerary": [
                    {"day": 1, "title": "Fly to Jomsom & Kagbeni", "desc": "Gateway to Upper Mustang."},
                    {"day": 2, "title": "Trek to Muktinath", "desc": "Sacred temple."},
                    {"day": 3, "title": "Trek to Marpha", "desc": "Apple orchards."},
                    {"day": 4, "title": "Trek to Ghasa", "desc": "Forest trail."},
                    {"day": 5, "title": "Trek to Tatopani", "desc": "Hot springs."},
                    {"day": 6, "title": "Trek to Ghorepani", "desc": "Long ascent."},
                    {"day": 7, "title": "Poon Hill & Drive Out", "desc": "Sunrise and return."}
                ]
            }
        ]
    },
     {
        "name": "Upper Mustang Trek",
        "slug": "upper-mustang",
        "region": "Mustang",
        "description": "Step back in time to the Forbidden Kingdom of Lo. A desert-like landscape with unique Tibetan culture and caves.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 14,
        "max_altitude_meters": 3840,
        "best_season": "Spring,Autumn,Monsoon",
        "image_url": "/jomsom/muktinath-jomsom-trek.jpg",
        "price_npr": 180000, # Expensive permit
        "options": [
            {
                "name": "Jeep Tour",
                "price": 200000,
                "duration": 10,
                "description": "Drive all the way to Lo Manthang.",
                "features": ["4WD Jeep", "Permits (500 USD)", "Guide", "Hotel"],
                "itinerary": [
                    {"day": 1, "title": "Drive to Pokhara", "desc": "Stopover."},
                    {"day": 2, "title": "Fly to Jomsom", "desc": "Drive to Kagbeni."},
                    {"day": 3, "title": "Drive to Chele", "desc": "Permit entry."},
                    {"day": 4, "title": "Drive to Syangboche", "desc": "Passes."},
                    {"day": 5, "title": "Drive to Lo Manthang", "desc": "Capital."},
                    {"day": 6, "title": "Explore Lo Manthang", "desc": "Caves and Monasteries."},
                    {"day": 7, "title": "Drive to Jomsom", "desc": "Return."},
                    {"day": 8, "title": "Fly Pokhara", "desc": "Exit."}
                ]
            }
        ]
    },
    # --- NEW DIVERSE TREKS FOR RECOMMENDATION ENGINE ---
    
    # 1. Budget + Long Duration (Backpacker Style)
    {
        "name": "Tamang Heritage Trail",
        "slug": "tamang-heritage-trail",
        "region": "Langtang",
        "description": "An off-the-beaten-path cultural trek through Tamang villages. Very affordable and culturally immersive.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 8,
        "max_altitude_meters": 3165,
        "best_season": "Spring,Autumn",
        "image_url": "/langtang/langtang-valley-trek-5-days.jpg", # Reusing Langtang image
        "price_npr": 35000, # Low budget
        "options": []
    },
    
    # 2. High Budget + Short Duration (Luxury/Heli)
    {
        "name": "Everest Breakfast Heli Tour",
        "slug": "everest-heli-breakfast",
        "region": "Everest",
        "description": "Fly to Everest Base Camp by helicopter, land at Kala Patthar, and enjoy breakfast at Everest View Hotel. Zero trekking required.",
        "difficulty": DifficultyLevel.EASY,
        "duration_days": 1,
        "max_altitude_meters": 5545,
        "best_season": "All Year",
        "image_url": "/everest/b160822010-banner-size.jpg", # Reusing Everest image
        "price_npr": 160000, # High cost for 1 day
        "options": []
    },

    # 3. Easy + Short (Family Friendly)
    {
        "name": "Dhampus Australian Camp Trek",
        "slug": "dhampus-australian-camp",
        "region": "Annapurna",
        "description": "A perfect short hike for families and beginners. Offers stunning views of the Annapurnas without the strenuous climb.",
        "difficulty": DifficultyLevel.EASY,
        "duration_days": 2,
        "max_altitude_meters": 2060,
        "best_season": "All Year",
        "image_url": "/annapurna/images.jpeg",
        "price_npr": 15000, # Very cheap
        "options": []
    },

    # 4. Extreme Difficulty + High Cost (Expedition Style)
    {
        "name": "Dhaulagiri Circuit Trek",
        "slug": "dhaulagiri-circuit",
        "region": "Annapurna", # Technically separate but often grouped or near
        "description": "One of the most challenging camping treks in Nepal. Cross the French Pass (5360m) and Dhampus Pass (5200m).",
        "difficulty": DifficultyLevel.EXTREME,
        "duration_days": 18,
        "max_altitude_meters": 5360,
        "best_season": "Autumn",
        "image_url": "/annapurna/Trekking-around-the-Annapurna-region.-Himalayas-Nepal.jpg", # Placeholder
        "price_npr": 180000,
        "options": []
    },

    # 5. Moderate + Long (Classic)
    {
        "name": "Kanchenjunga Circuit",
        "slug": "kanchenjunga-circuit",
        "region": "Kanchenjunga", # Adding new region implicitly to DB? Need to check if UI handles new regions.
        "description": "Visit the north and south base camps of the world's third-highest peak. True wilderness trekking.",
        "difficulty": DifficultyLevel.HARD,
        "duration_days": 21,
        "max_altitude_meters": 5143,
        "best_season": "Spring,Autumn",
        "image_url": "/everest/49154534931_74c5ca3775_k.jpg", # Placeholder snow peak
        "price_npr": 220000,
        "options": []
    },

    # 6. Easy + High Cost (Luxury Lodge)
    {
        "name": "Everest Luxury Lodge Trek",
        "slug": "everest-luxury-lodge",
        "region": "Everest",
        "description": "Experience the Khumbu in style. Stay at high-end lodges like Yeti Mountain Home with en-suite bathrooms and heated rooms.",
        "difficulty": DifficultyLevel.EASY, # Relative to altitude, the walking is moderate but comfort is high
        "duration_days": 8,
        "max_altitude_meters": 3860, # Tengboche
        "best_season": "Spring,Autumn,Winter",
        "image_url": "/everest/b160822010-banner-size.jpg",
        "price_npr": 250000,
        "options": []
    },

    # 7. Short + Hard (Fastpacking)
    {
        "name": "Mardi Himal Fastpack",
        "slug": "mardi-himal-fast",
        "region": "Annapurna",
        "description": "For fit trail runners. Complete the Mardi Himal trek in just 3 days.",
        "difficulty": DifficultyLevel.HARD, # Physically demanding speed
        "duration_days": 3,
        "max_altitude_meters": 4500,
        "best_season": "Spring,Autumn",
        "image_url": "/annapurna/images.jpeg",
        "price_npr": 25000,
        "options": []
    },
    
    # 8. Cultural + Moderate (Mustang alternative)
    {
        "name": "Lower Mustang Trek",
        "slug": "lower-mustang",
        "region": "Mustang",
        "description": "Explore the gateway to Mustang without the expensive permit. Jomsom, Kagbeni, and Marpha.",
        "difficulty": DifficultyLevel.MODERATE,
        "duration_days": 6,
        "max_altitude_meters": 2800,
        "best_season": "Spring,Autumn,Winter",
        "image_url": "/jomsom/muktinath-jomsom-trek.jpg",
        "price_npr": 45000,
        "options": []
    }
]

async def init_treks(db: AsyncSession) -> None:
    # First, delete existing treks that are not in the new list (e.g. Bungee)
    # Ideally should check by slug, but for now we are just seeding.
    # To properly clean up old non-trek items, we might want to truncate or delete specific slugs.
    # However, standard practice here is usually just adding/updating.
    # Let's interactively check/remove if possible or just rely on manual DB reset if needed.
    # For this task, I'll add a delete step for known removed items to be safe.
    
    treks_to_remove = ["kushma-bungee", "last-resort-bungee"]
    for slug in treks_to_remove:
        result = await db.execute(select(Trek).filter(Trek.slug == slug))
        trek = result.scalars().first()
        if trek:
            await db.delete(trek)
            print(f"Removed non-trek item: {slug}")
    
    for trek_data in INITIAL_TREKS:
        result = await db.execute(select(Trek).filter(Trek.slug == trek_data["slug"]))
        trek = result.scalars().first()
        
        if trek:
            # Update existing
            trek.image_url = trek_data["image_url"]
            trek.description = trek_data["description"]
            trek.region = trek_data["region"]
            trek.price_npr = trek_data.get("price_npr")
            trek.options = trek_data.get("options")
            trek.difficulty = trek_data["difficulty"]
            trek.duration_days = trek_data["duration_days"]
            trek.max_altitude_meters = trek_data["max_altitude_meters"]
            print(f"Updating trek: {trek_data['name']}")
        else:
            # Create new
            trek_in = Trek(**trek_data)
            db.add(trek_in)
            print(f"Adding trek: {trek_data['name']}")
    
    await db.commit()
    print("Treks seeded/updated.")
