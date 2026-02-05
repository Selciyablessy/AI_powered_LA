import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import joblib

df = pd.read_csv("data.csv")

# Use ONLY these columns
features = [
    "StudyHours",
    "Attendance",
    "Resources",
    "Motivation",
    "Discussions",
    "AssignmentCompletion",
    "ExamScore",
    "StressLevel"
]

X = df[features]
y = df["FinalGrade"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestRegressor(n_estimators=150, random_state=42)
model.fit(X_train, y_train)

joblib.dump(model, "student_model.pkl")

print("✅ Model retrained with correct features")
