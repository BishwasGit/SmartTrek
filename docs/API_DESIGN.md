# API Design - Smart Trek Nepal

## Overview
RESTful API built with FastAPI. All response bodies are JSON.

## Base URL
`/api/v1`

## Endpoints

### Authentication
- `POST /auth/login` - Get access token
- `POST /auth/register` - Register new user

### Users
- `GET /users/me` - Get current user profile
- `PUT /users/me` - Update profile

### Treks
- `GET /treks` - List all treks (with pagination/filtering)
- `GET /treks/{id}` - Get details of a specific trek
- `GET /treks/search` - Search treks by criteria

### Recommendations (Future)
- `POST /recommendations/generate` - Trigger recommendation engine
- `GET /recommendations` - Get stored recommendations for user

## Error Handling
Standard HTTP status codes:
- 200: Success
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error
