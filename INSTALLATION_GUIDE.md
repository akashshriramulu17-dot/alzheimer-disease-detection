# Alzheimer's Disease Detection System - Installation Guide

Complete step-by-step instructions to run the application on any device.

---

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Windows Installation](#windows-installation)
3. [macOS Installation](#macos-installation)
4. [Linux Installation](#linux-installation)
5. [Running the Application](#running-the-application)
6. [Testing the Application](#testing-the-application)
7. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Minimum Requirements
- **OS**: Windows 10+, macOS 10.14+, or Linux (Ubuntu 18.04+)
- **Python**: 3.10 or higher
- **RAM**: 2GB minimum (4GB recommended)
- **Disk Space**: 500MB for dependencies
- **Browser**: Any modern browser (Chrome, Firefox, Safari, Edge)
- **Network**: Localhost connectivity (127.0.0.1)

### Recommended Setup
- Python 3.10.11 or latest
- 4GB RAM or more
- SSD for faster installation
- Windows 10/11, macOS 12+, or Ubuntu 20.04+

---

## Windows Installation

### Step 1: Install Python 3.10

1. **Download Python**:
   - Visit: https://www.python.org/downloads/
   - Download Python 3.10.11 (or latest 3.10.x version)
   - Choose "Windows installer (64-bit)"

2. **Install Python**:
   - Run the installer
   - **IMPORTANT**: Check "Add Python to PATH" ✓
   - Choose "Install Now" or customize installation
   - Verify installation location (e.g., `C:\Program Files\Python310\`)

3. **Verify Installation**:
   ```powershell
   python --version
   pip --version
   ```
   Should show Python 3.10.x and pip version

### Step 2: Disable Microsoft Store Python Aliases

If you get "Python not found" error:

1. Open **Settings** → **Apps** → **Advanced app settings** → **App execution aliases**
2. Find **"App Installer"** entries for:
   - `python.exe`
   - `python3.exe`
3. Toggle **OFF** both switches
4. Close and reopen PowerShell

### Step 3: Get the Project

**Option A: Download from GitHub**
```powershell
# Clone the repository (if available)
git clone <repository-url>
cd diease_pred_project
```

**Option B: Manual Copy**
- Copy the entire project folder to your desired location
- Navigate to the folder in PowerShell

### Step 4: Install Python Dependencies

```powershell
# Navigate to backend directory
cd backend

# Install all required packages
pip install -r requirements.txt
```

**Expected packages to install**:
- fastapi
- uvicorn
- tensorflow
- opencv-python
- sqlalchemy
- python-jose
- python-decouple
- pydicom
- pillow
- requests

### Step 5: Verify Backend Setup

```powershell
# Test if all packages are installed
python -c "import fastapi, tensorflow, sqlalchemy; print('✓ All packages installed successfully')"
```

---

## macOS Installation

### Step 1: Install Python 3.10

**Using Homebrew (Recommended)**:
```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Python
brew install python@3.10

# Verify installation
python3.10 --version
```

**Using Official Installer**:
1. Download from: https://www.python.org/downloads/macos/
2. Run the installer
3. Follow on-screen instructions

### Step 2: Get the Project

```bash
# Clone repository
git clone <repository-url>
cd diease_pred_project
```

### Step 3: Install Dependencies

```bash
cd backend
pip3.10 install -r requirements.txt
```

### Step 4: Verify Installation

```bash
python3.10 -c "import fastapi, tensorflow, sqlalchemy; print('✓ All packages installed')"
```

---

## Linux Installation

### Step 1: Install Python 3.10 (Ubuntu/Debian)

```bash
# Update package manager
sudo apt update
sudo apt upgrade

# Install Python 3.10
sudo apt install python3.10 python3.10-venv python3-pip

# Verify installation
python3.10 --version
```

### For Other Linux Distributions

Refer to your distro's package manager documentation to install Python 3.10.

### Step 2: Get the Project

```bash
git clone <repository-url>
cd diease_pred_project
```

### Step 3: Install Dependencies

```bash
cd backend
pip3 install -r requirements.txt
```

### Step 4: Verify Installation

```bash
python3.10 -c "import fastapi, tensorflow, sqlalchemy; print('✓ All packages installed')"
```

---

## Running the Application

### Method 1: Two Terminal Windows (Recommended)

**Terminal 1 - Backend Server**:

**Windows**:
```powershell
cd C:\path\to\diease_pred_project\backend
& "C:\Program Files\Python310\python.exe" -m uvicorn main:app --reload
```

**macOS/Linux**:
```bash
cd /path/to/diease_pred_project/backend
python3.10 -m uvicorn main:app --reload
```

Expected output:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

**Terminal 2 - Frontend Server**:

**Windows**:
```powershell
cd C:\path\to\diease_pred_project\frontend-web
& "C:\Program Files\Python310\python.exe" -m http.server 8080
```

**macOS/Linux**:
```bash
cd /path/to/diease_pred_project/frontend-web
python3.10 -m http.server 8080
```

Expected output:
```
Serving HTTP on 0.0.0.0 port 8080 ...
```

### Method 2: Background Execution (Advanced)

**Windows PowerShell**:
```powershell
# Start backend in background
Start-Process powershell -ArgumentList "cd backend; & 'C:\Program Files\Python310\python.exe' -m uvicorn main:app --reload"

# Start frontend in background
Start-Process powershell -ArgumentList "cd frontend-web; & 'C:\Program Files\Python310\python.exe' -m http.server 8080"
```

**macOS/Linux**:
```bash
# Start both servers in background
cd backend && python3.10 -m uvicorn main:app --reload &
cd ../frontend-web && python3.10 -m http.server 8080 &
```

---

## Testing the Application

### Step 1: Open Web Application

1. Open your browser
2. Navigate to: **http://localhost:8080**
3. You should see the login screen with purple gradient background

### Step 2: Register New Account

1. Click **"Register"** button
2. Enter:
   - **Email**: test@example.com (or any email)
   - **Password**: password123
3. Click **"Register"** button
4. You should return to login form with email pre-filled

### Step 3: Login

1. Enter your password from Step 2
2. Click **"Login"** button
3. Should see **"Upload Brain Scan"** page

### Step 4: Upload & Analyze Scan

1. Click **"Choose File"** button
2. Select any image file (JPG, PNG, or DICOM)
3. Click **"Upload and Analyze"** button
4. Should see results in blue box:
   - Diagnosis (Normal, MCI, or Alzheimer's)
   - Confidence score
   - Explanation

### Step 5: View Scan History

1. Click **"View History"** button
2. Should see list of previous scans with:
   - Filename
   - Result
   - Confidence
   - Timestamp

### Step 6: Logout

1. Click **"Logout"** button
2. Should return to login screen

---

## API Testing (Optional)

### Using Swagger UI

1. Open: **http://localhost:8000/docs**
2. Try available endpoints:
   - `/register` - Create new user
   - `/token` - Login and get JWT token
   - `/analyze` - Upload and analyze scan
   - `/scans` - Get user's scan history

### Using cURL (Command Line)

**Register**:
```bash
curl -X POST "http://localhost:8000/register?email=test@example.com&password=pass123"
```

**Login**:
```bash
curl -X POST "http://localhost:8000/token?email=test@example.com&password=pass123"
```

**View History** (replace TOKEN with actual JWT token):
```bash
curl -X GET "http://localhost:8000/scans" \
  -H "Authorization: Bearer TOKEN"
```

---

## Troubleshooting

### Issue: "Python not found"

**Solution**:
1. Verify Python installation: `python --version`
2. On Windows, disable Microsoft Store Python aliases (see Step 2 of Windows Installation)
3. Use full path: `C:\Program Files\Python310\python.exe`

### Issue: "Port already in use (port 8000 or 8080)"

**Solution**:
```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F

# Or use different ports
# Backend: change 8000 to 8001
# Frontend: change 8080 to 8081
```

**macOS/Linux**:
```bash
# Find process
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Issue: "ModuleNotFoundError: No module named 'fastapi'"

**Solution**:
```bash
# Reinstall dependencies
pip install -r requirements.txt

# Or install individually
pip install fastapi uvicorn tensorflow opencv-python sqlalchemy
```

### Issue: "Connection refused" when accessing http://localhost:8080

**Solution**:
1. Verify frontend server is running (check Terminal 2)
2. Check firewall settings
3. Try: http://127.0.0.1:8080 instead

### Issue: "CORS error" or "API not responding"

**Solution**:
1. Verify backend server is running (check Terminal 1)
2. Check http://localhost:8000/docs is accessible
3. Restart both servers

### Issue: "File upload fails"

**Solution**:
1. Ensure file size < 20MB
2. Use supported formats: JPG, PNG, DICOM
3. Check backend logs in Terminal 1 for error details
4. Verify sufficient disk space in project directory

### Issue: "Database locked" error

**Solution**:
```bash
# Navigate to backend directory
cd backend

# Remove locked database
rm alzheimer.db

# Restart backend server (will create new database)
```

---

## Project Structure

```
diease_pred_project/
├── backend/
│   ├── main.py                 # FastAPI app & endpoints
│   ├── models.py               # Database models (User, Scan)
│   ├── auth.py                 # Authentication & JWT
│   ├── database.py             # Database connection
│   ├── analyze.py              # ML preprocessing & inference
│   ├── requirements.txt         # Python dependencies
│   └── alzheimer.db            # SQLite database (created at runtime)
├── frontend-web/
│   ├── index.html              # Web UI structure
│   ├── styles.css              # UI styling
│   ├── script.js               # API communication & logic
│   └── .gitkeep
├── mobile-app/
│   └── AlzheimerDetection/     # React Native scaffold
├── README.md                    # Quick start guide
├── INSTALLATION_GUIDE.md        # This file
└── SYSTEM_STATUS.md             # System status documentation
```

---

## Next Steps

### For Development
1. Explore the codebase in `backend/` and `frontend-web/`
2. Check `analyze.py` to integrate real TensorFlow ML model
3. Review `main.py` to understand API endpoints

### For Production
1. Replace dummy ML model with trained TensorFlow CNN
2. Set up database encryption for medical data
3. Implement HIPAA compliance measures
4. Deploy using Docker containerization
5. Use production WSGI server (Gunicorn)
6. Set up HTTPS/SSL certificates

### For Mobile
1. Complete React Native app in `mobile-app/AlzheimerDetection/`
2. Add camera/gallery image picker functionality
3. Test on iOS and Android emulators
4. Implement offline data caching

---

## Support

If you encounter issues:

1. **Check logs**: Look at terminal output for error messages
2. **Verify paths**: Ensure all file paths are correct
3. **Check ports**: Make sure ports 8000 and 8080 are available
4. **Reinstall dependencies**: Run `pip install -r requirements.txt` again
5. **Check Python version**: Confirm you're using Python 3.10+

---

## Summary

| Component | Port | Command |
|-----------|------|---------|
| Backend API | 8000 | `python -m uvicorn main:app --reload` |
| Frontend Web | 8080 | `python -m http.server 8080` |
| Swagger Docs | 8000 | http://localhost:8000/docs |
| Web App | 8080 | http://localhost:8080 |

---

**Created**: January 2026  
**Last Updated**: January 2026  
**Status**: Ready for deployment and testing
