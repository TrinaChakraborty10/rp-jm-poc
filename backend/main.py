from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
import os

from backend.modern_resume_parser import ResumeParser
from backend.job_matching import normalize, compute_score
from backend.db import get_connection

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Resume Parser API Running"}

@app.post("/upload-resume")
def upload_resume(file: UploadFile = File(...)):
    save_path = f"data/resumes/{file.filename}"
    with open(save_path, "wb") as f:
        f.write(file.file.read())

    parser = ResumeParser(save_path)
    data = parser.get_extracted_data()  

    return data

@app.get("/suggested-jobs")
def suggested_jobs(email: str):
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM resume WHERE email=%s", (email,))
    resume = cursor.fetchone()

    if not resume:
        return []

    resume_skills = normalize(resume["skills"])

    cursor.execute("SELECT * FROM job_samples")
    jobs = cursor.fetchall()

    results = []
    for job in jobs:
        job_skills = normalize(job["required_skills"])
        score = compute_score(resume_skills, job_skills)

        results.append({
            "job_id": job["job_id"],
            "title": job["title"],
            "company": job["company"],
            "location": job["location"],
            "score": score
        })

    results.sort(key=lambda x: x["score"], reverse=True)
    return results