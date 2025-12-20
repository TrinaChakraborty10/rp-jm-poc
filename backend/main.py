from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import os

from backend.modern_resume_parser import ResumeParser
from backend.job_matching import normalize, compute_score
from backend.db import get_connection

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

@app.post("/apply")
def apply_for_job(email: str, job_id: int):
    db = get_connection()
    cursor = db.cursor()

    query = cursor.execute(query, (email, job_id))
    db.commit()

    return {"message": "Application submitted successfully"}

@app.post("/shortlist")
def shortlist_candidate(email: str, job_id: int):
    db = get_connection()
    cursor = db.cursor()

    shortlist_query = cursor.execute(shortlist_query, (email, job_id))
    update_query = cursor.execute(update_query, (email, job_id))

    db.commit()

    return {"message": "Candidate shortlisted successfully"}

@app.post("/login")
def login(email: str, password: str):
    db = get_connection()
    cursor = db.cursor(dictionary = True)

    query = "SELECT * FROM user WHERE user_email = %s and password = %s"
    cursor.execute(query, (email, password))
    user = cursor.fetchone()

    if not user :
        return "Incorrect email or password. Pls. enter once again."

    else :
        return user

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)