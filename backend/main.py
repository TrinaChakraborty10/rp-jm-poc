from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os

from backend.modern_resume_parser import ResumeParser
from backend.job_matching import normalize, compute_score
from backend.db import get_connection

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    try:
        return {"message": "Resume Parser API Running"}
    except Exception as e:
        return {"error": str(e)}

@app.post("/upload-resume")
def upload_resume(file: UploadFile = File(...)):
    try:
        os.makedirs("data/resumes", exist_ok=True)
        save_path = f"data/resumes/{file.filename}"

        with open(save_path, "wb") as f:
            f.write(file.file.read())

        parser = ResumeParser(save_path)
        data = parser.get_extracted_data()

        return data

    except Exception as e:
        return {"error": str(e)}

@app.get("/suggested-jobs")
def suggested_jobs(email: str):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM resume WHERE email = %s",
            (email,)
        )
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

    except Exception as e:
        return {"error": str(e)}

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()

@app.post("/apply")
def apply_for_job(email: str, job_id: int):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor()

        query = """
        INSERT INTO applications (resume_email, job_id, status)
        VALUES (%s, %s, 'applied')
        """
        cursor.execute(query, (email, job_id))
        db.commit()

        return {"message": "Application submitted successfully"}

    except Exception as e:
        return {"error": str(e)}

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()

@app.post("/shortlist")
def shortlist_candidate(email: str, job_id: int):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor()

        query = """
        UPDATE applications
        SET status = 'shortlisted'
        WHERE resume_email = %s AND job_id = %s
        """
        cursor.execute(query, (email, job_id))
        db.commit()

        return {"message": "Candidate shortlisted successfully"}

    except Exception as e:
        return {"error": str(e)}

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()

@app.post("/login")
def login(email: str, password: str):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)

        query = """
        SELECT id, user_email, role, fname
        FROM user
        WHERE user_email = %s AND password = %s
        """
        cursor.execute(query, (email, password))
        user = cursor.fetchone()

        if not user:
            raise HTTPException(
                status_code=401,
                detail="Incorrect email or password"
            )

        return {
            "status": "success",
            "user": {
                "id": user["id"],
                "email": user["user_email"],
                "role": user["role"],
                "fname": user["fname"]
            }
        }

    except HTTPException as e:
        raise e

    except Exception as e:
        print("Login error:", e)
        raise HTTPException(
            status_code=500,
            detail="Server error"
        )

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()

@app.post("/register")
def register(email: str, password: str, role: str, fname: str):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor()

        query = """
        INSERT INTO user (user_email, password, role, fname)
        VALUES (%s, %s, %s, %s)
        """
        cursor.execute(query, (email, password, role, fname))
        db.commit()

        return {
            "status": "success",
            "message": "Registered successfully"
        }

    except Exception as e:
        print("Register error:", e)
        return {
            "status": "error",
            "message": str(e)
        }

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()

@app.get("/suggested-resumes")
def suggested_resumes(job_id: int):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)

        query = """
        SELECT r.skills, r.email
        FROM resume r
        JOIN applications a ON r.email = a.resume_email
        WHERE a.job_id = %s
        """
        cursor.execute(query, (job_id,))
        return cursor.fetchall()

    except Exception as e:
        return {"error": str(e)}

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()

@app.get("/my-applications")
def my_applications(email: str):
    db = None
    cursor = None

    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)

        query = """
        SELECT job_id, status
        FROM applications
        WHERE resume_email = %s
        """
        cursor.execute(query, (email,))
        return cursor.fetchall()

    except Exception as e:
        return {"error": str(e)}

    finally:
        if cursor:
            cursor.close()
        if db:
            db.close()