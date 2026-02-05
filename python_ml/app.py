from flask import Flask, request, jsonify
from semantic_ai import get_java_ai_answer
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    question = data.get("message", "")

    answer = get_java_ai_answer(question)

    return jsonify({
        "reply": answer
    })

if __name__ == "__main__":
    app.run(port=5001, debug=True)
