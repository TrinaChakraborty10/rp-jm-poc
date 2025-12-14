def normalize(text: str):
    if not text:
        return set()
    return {skill.strip().lower() for skill in text.split(",") if skill.strip()}


def compute_score(resume_skills: set, job_skills: set):
    if not job_skills:
        return 0

    overlap = resume_skills.intersection(job_skills)

    score = len(overlap) / len(job_skills)
    return round(score, 2)
