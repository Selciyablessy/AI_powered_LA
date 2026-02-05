from sentence_transformers import SentenceTransformer, util
from java_knowledge import java_knowledge
import torch

# Load transformer model (REAL AI)
model = SentenceTransformer("all-MiniLM-L6-v2")

# Prepare knowledge base
questions = [item["question"] for item in java_knowledge]
answers = [item["answer"] for item in java_knowledge]

# Convert knowledge to embeddings (vector memory)
knowledge_embeddings = model.encode(questions, convert_to_tensor=True)

def get_java_ai_answer(user_question):
    # Convert user question to vector
    user_embedding = model.encode(user_question, convert_to_tensor=True)

    # Semantic similarity
    scores = util.cos_sim(user_embedding, knowledge_embeddings)

    best_match_index = torch.argmax(scores).item()
    confidence = scores[0][best_match_index].item()

    if confidence < 0.45:
        return "🤔 I’m still learning this topic. Please ask a core Java concept."

    return answers[best_match_index]
