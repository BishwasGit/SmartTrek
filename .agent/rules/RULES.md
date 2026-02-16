---
trigger: always_on
---

# Smart Trek Nepal – Project Rules

This document defines the boundaries, constraints, and guiding principles for the Smart Trek Nepal project.  
All contributors (human or AI) must adhere to these rules throughout development.

---

## 1. Project Scope Rules

- The system focuses on **personalized trekking recommendations** for youth trekkers aged **18–35**.
- The project is a **research-driven system**, not a commercial booking platform.
- The system provides **decision support**, not medical or safety guarantees.

---

## 2. Architecture Rules

- The system must follow an **API-first architecture**.
- Frontend clients (web and future mobile apps) must communicate **only via REST APIs**.
- The database must **never** be accessed directly by frontend or mobile clients.

---

## 3. Technology Constraints

- **Backend language:** Python
- **Backend framework:** FastAPI (preferred) or Flask
- **Primary database:** PostgreSQL (mandatory)
- **Frontend:** React.js or Next.js with Tailwind CSS
- **Mapping:** Leaflet or Google Maps API

❌ MySQL, Firebase, or NoSQL databases must not replace PostgreSQL as the primary database.

---

## 4. Development Phase Rules

### Phase 1 – Setup & Foundation
- Only project setup, scaffolding, and architecture are allowed.
- No machine learning models or recommendation logic.
- No dataset processing or training.

### Phase 2 – Data & Analysis
- Data collection and preprocessing allowed.
- Exploratory analysis permitted.
- No production deployment.

### Phase 3 – Machine Learning
- Recommendation models may be implemented.
- Model evaluation and validation required.

---

## 5. Data Integrity & Ethics

- User data must be stored securely.
- No sensitive personal or medical data beyond what is necessary for research.
- Recommendations must be **advisory**, not prescriptive.

---

## 6. Scalability & Maintainability

- Code must be modular and readable.
- Business logic must be separated from API routing.
- The system must remain extensible for future mobile app integration.

---

## 7. Documentation Rule

- All major components must be documented.
- Any deviation from these rules must be justified and recorded.
