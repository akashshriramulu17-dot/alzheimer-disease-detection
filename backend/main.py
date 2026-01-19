import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, File, UploadFile, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, database, auth
from analyze import analyze_scan
import shutil

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Alzheimer's Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register")
def register(email: str, password: str, db: Session = Depends(database.get_db)):
    existing_user = db.query(models.User).filter(models.User.email == email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = auth.get_password_hash(password)
    db_user = models.User(email=email, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return {"message": "User created successfully"}

@app.post("/token")
def login(email: str, password: str, db: Session = Depends(database.get_db)):
    user = auth.authenticate_user(db, email, password)
    if not user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/analyze")
def analyze(file: UploadFile = File(...), current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    if file.size > 20 * 1024 * 1024:  # 20MB
        raise HTTPException(status_code=400, detail="File too large")
    file_path = f"temp_{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    result = analyze_scan(file_path)
    os.remove(file_path)
    # Save to db
    db_scan = models.Scan(user_id=current_user.id, filename=file.filename, result=result["result"], confidence=result["confidence"])
    db.add(db_scan)
    db.commit()
    return result

@app.get("/scans")
def get_scans(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    scans = db.query(models.Scan).filter(models.Scan.user_id == current_user.id).all()
    return scans

@app.get("/")
def read_root():
    return {"message": "Alzheimer's Detection API", "disclaimer": "For educational purposes only. Consult a doctor."}