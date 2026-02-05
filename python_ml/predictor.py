import joblib
import numpy as np

model = joblib.load("student_model.pkl")

# 🔁 MAPPINGS (MATCH YOUR DATASET)
RESOURCE_MAP = {"Low": 0, "Medium": 1, "High": 2}
MOTIVATION_MAP = {"Low": 0, "Moderate": 1, "High": 2}
DISCUSSION_MAP = {"Never": 0, "Sometimes": 1, "Often": 2}
STRESS_MAP = {"Low": 0, "Moderate": 1, "High": 2}

def predict_performance(data):

    # -------- RULE-BASED SCORE (0–100) --------
    rule_score = (
        0.4 * float(data["ExamScore"]) +
        0.3 * float(data["AssignmentCompletion"]) +
        0.2 * float(data["Attendance"]) +
        0.1 * float(data["StudyHours"]) * 5
    )

    # -------- ML INPUT (NUMERIC ONLY) --------
    X = np.array([[ 
        float(data["StudyHours"]),
        float(data["Attendance"]),
        RESOURCE_MAP.get(data["Resources"], 1),
        MOTIVATION_MAP.get(data["Motivation"], 1),
        DISCUSSION_MAP.get(data["Discussions"], 0),
        float(data["AssignmentCompletion"]),
        float(data["ExamScore"]),
        STRESS_MAP.get(data["StressLevel"], 1)
    ]])

    # -------- ML PREDICTION --------
    ml_prediction = model.predict(X)[0]     # 0–3
    ml_score = ml_prediction * 25            # scale → 0–75

    # -------- HYBRID FINAL SCORE --------
    final_score = (0.7 * rule_score) + (0.3 * ml_score)
    final_score = max(0, min(100, final_score))

    # -------- RISK LEVEL --------
    if final_score < 40:
        risk = "High"
    elif final_score < 60:
        risk = "Medium"
    elif final_score < 80:
        risk = "Moderate"
    else:
        risk = "Low"

    return {
        "predicted_grade": round(final_score, 2),
        "risk_level": risk
    }
