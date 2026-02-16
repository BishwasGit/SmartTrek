# Database & Migrations

## Setup using Alembic

1.  Navigate to `backend/`.
2.  Ensure virtual environment is active and dependencies are installed.
3.  Initialize Alembic (if not already done):
    ```bash
    alembic init migrations
    ```
    *Note: You may need to configure `alembic.ini` to point to the `database/migrations` folder or just keep migrations inside `backend/` for simplicity with imports.*

## Recommended Structure
If you wish to keep migrations separate in this folder:
1.  Move the generated `migrations` folder here.
2.  Update `alembic.ini` `script_location` path.

For now, `backend/` is ready to run `alembic init`.
