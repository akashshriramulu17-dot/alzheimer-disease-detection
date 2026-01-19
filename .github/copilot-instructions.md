<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->
- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements

- [x] Scaffold the Project

- [x] Customize the Project

- [x] Install Required Extensions

- [x] Compile the Project

- [x] Create and Run Task

- [x] Launch the Project

- [x] Ensure Documentation is Complete

## Alzheimer's Disease Detection System - AI Coding Agent Guide

### Project Overview
AI-powered Alzheimer's disease detection system with Python FastAPI backend, web frontend (HTML/CSS/JS), and React Native mobile app. Users upload brain scans for ML-based analysis with result tracking.

### Architecture & Key Components

**Backend (Python/FastAPI)** - `backend/`
- Core app server with user auth (JWT/bcrypt), scan upload endpoint, SQLite persistence
- File structure: `main.py` (endpoints), `models.py` (User/Scan DB models), `auth.py` (authentication), `analyze.py` (ML inference), `database.py` (DB setup)
- Dependencies: FastAPI, uvicorn, TensorFlow, opencv-python, sqlalchemy, python-jose
- Running: `cd backend && python -m uvicorn main:app --reload` (port 8000)

**Frontend (Vanilla JS)** - `frontend-web/`
- Single-page app with login/register, file upload, result display, scan history
- Files: `index.html` (UI structure), `script.js` (API calls via fetch), `styles.css` (styling)
- Served by: `python -m http.server 8080` from `frontend-web/` directory
- Communicates with backend at `http://localhost:8000`

**Mobile** - `mobile-app/AlzheimerDetection/` (React Native scaffold, incomplete)

### Critical Workflows

1. **Local Development**: Backend auto-reloads on code changes (uvicorn reload mode). Web frontend requires browser refresh.
2. **Database**: SQLite stored at `backend/alzheimer.db`. Models: User (email, hashed_password), Scan (user_id, filename, result, confidence).
3. **Authentication**: POST `/token` with email/password returns JWT token. Token required in Authorization header for protected endpoints (`/analyze`, `/scans`).
4. **Image Analysis**: `analyze.py` preprocesses images (resize 224x224, normalize), then runs ML inference. Currently dummy model; replace with real TensorFlow CNN.

### Project-Specific Patterns & Conventions

- **Imports in backend**: Use absolute imports (not relative) since running with `python -m uvicorn`. Example: `import models, database` not `from . import models`.
- **File paths**: Use forward slashes or `os.path.join()` for cross-platform compatibility.
- **ML preprocessing**: Images resized to 224x224, normalized to [0,1] range. DICOM files converted to 3-channel RGB.
- **Error handling**: FastAPI HTTPException returns JSON errors; frontend catches with `.ok` check on response.
- **CORS**: Enabled for all origins in dev (restrict in production to specific domains).

### Integration Points

- **API-Frontend contract**: Frontend sends multipart/form-data for file upload. Backend returns JSON: `{result, confidence, explanation}`.
- **Database queries**: Use SQLAlchemy ORM through `Depends(database.get_db)` in endpoints.
- **Token validation**: `Depends(auth.get_current_user)` automatically validates JWT and returns User object.

### Common Development Tasks

- Add new endpoint: Edit `main.py`, create route with `@app.post()` or `@app.get()`, use Depends for auth/db.
- Modify UI: Edit `frontend-web/index.html` (structure) or `script.js` (logic). Refresh browser to see changes.
- Test API: Use Swagger UI at `http://localhost:8000/docs` or curl: `curl -X POST http://localhost:8000/register -H "Content-Type: application/x-www-form-urlencoded" -d "email=test@example.com&password=123"`
- Debug backend: Check uvicorn console output or add `print()` statements (appear in terminal).

### Quick Start for New Contributors

1. Start backend: `cd backend && python -m uvicorn main:app --reload`
2. Start frontend: `cd frontend-web && python -m http.server 8080`
3. Open `http://localhost:8080` in browser
4. Register new account and upload test image to see end-to-end flow
5. Check Swagger UI (`http://localhost:8000/docs`) for endpoint documentation

### Known Limitations & Future Work

- ML model is dummy (random predictions). Replace with trained TensorFlow model in `analyze.py`.
- No password reset flow. Add token-based recovery in auth module.
- Medical data unencrypted. Implement database encryption for production.
- No multiuser scan sharing or doctor integration yet.

### External Dependencies & Versions

- Python 3.10+
- FastAPI (auto-docs generation via Swagger)
- TensorFlow (for real CNN implementation)
- SQLAlchemy (ORM for database)
- PyJWT (token generation/validation)
- bcrypt (password hashing)

<!--
## Execution Guidelines
PROGRESS TRACKING:
- If any tools are available to manage the above todo list, use it to track progress through this checklist.
- After completing each step, mark it complete and add a summary.
- Read current todo list status before starting each new step.

COMMUNICATION RULES:
- Avoid verbose explanations or printing full command outputs.
- If a step is skipped, state that briefly (e.g. "No extensions needed").
- Do not explain project structure unless asked.
- Keep explanations concise and focused.

DEVELOPMENT RULES:
- Use '.' as the working directory unless user specifies otherwise.
- Avoid adding media or external links unless explicitly requested.
- Use placeholders only with a note that they should be replaced.
- Use VS Code API tool only for VS Code extension projects.
- Once the project is created, it is already opened in Visual Studio Code—do not suggest commands to open this project in Visual Studio again.
- If the project setup information has additional rules, follow them strictly.

FOLDER CREATION RULES:
- Always use the current directory as the project root.
- If you are running any terminal commands, use the '.' argument to ensure that the current working directory is used ALWAYS.
- Do not create a new folder unless the user explicitly requests it besides a .vscode folder for a tasks.json file.
- If any of the scaffolding commands mention that the folder name is not correct, let the user know to create a new folder with the correct name and then reopen it again in vscode.

EXTENSION INSTALLATION RULES:
- Only install extension specified by the get_project_setup_info tool. DO NOT INSTALL any other extensions.

PROJECT CONTENT RULES:
- If the user has not specified project details, assume they want a "Hello World" project as a starting point.
- Avoid adding links of any type (URLs, files, folders, etc.) or integrations that are not explicitly required.
- Avoid generating images, videos, or any other media files unless explicitly requested.
- If you need to use any media assets as placeholders, let the user know that these are placeholders and should be replaced with the actual assets later.
- Ensure all generated components serve a clear purpose within the user's requested workflow.
- If a feature is assumed but not confirmed, prompt the user for clarification before including it.
- If you are working on a VS Code extension, use the VS Code API tool with a query to find relevant VS Code API references and samples related to that query.

TASK COMPLETION RULES:
- Your task is complete when:
  - Project is successfully scaffolded and compiled without errors
  - copilot-instructions.md file in the .github directory exists in the project
  - README.md file exists and is up to date
  - User is provided with clear instructions to debug/launch the project

Before starting a new task in the above plan, update progress in the plan.
-->
- Work through each checklist item systematically.
- Keep communication concise and focused.
- Follow development best practices.