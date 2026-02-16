# Database Schema Design - Smart Trek Nepal

## Overview
The database uses PostgreSQL to store user data, trek information, and system parameters.

## Tables (Proposed)

### 1. Users (`users`)
Stores registered users.
- `id` (PK, Integer/UUID)
- `email` (String, Unique)
- `hashed_password` (String)
- `full_name` (String)
- `created_at` (Timestamp)
- `role` (Enum: 'trekker', 'admin')

### 2. Treks (`treks`)
Stores static information about trekking routes.
- `id` (PK, Integer)
- `name` (String)
- `description` (Text)
- `region` (String)
- `difficulty_level` (Enum: 'Soft', 'Moderate', 'Hard')
- `duration_days` (Integer)
- `max_altitude` (Integer)
- `best_season` (String)

### 3. Routes (`routes`)
Stores geospatial data for treks (simplified for MVP).
- `id` (PK, Integer)
- `trek_id` (FK -> treks.id)
- `coordinates_json` (JSONB) - Stores sequence of [lat, long]
- `waypoints` (JSONB) - key points like tea houses

### 4. User Preferences (`user_preferences`)
Stores survey data for recommendations.
- `id` (PK, Integer)
- `user_id` (FK -> users.id)
- `preferred_difficulty` (Enum)
- `budget_range` (String)
- `solo_travel` (Boolean)

## Relationships
- One User has One UserPreference.
- One Trek has One Route (or many variations).
- Users can have Many SavedTreks (Join table, future).
