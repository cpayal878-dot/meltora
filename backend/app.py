from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

@app.route("/")
def home():
    return jsonify({
        "project": "MELTORA",
        "message": "Welcome to MELTORA Backend!",
        "status": "Running successfully"
    })

@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "MELTORA backend is connected!",
        "project": "MELTORA",
        "database": "Not connected yet"
    })

if __name__ == "__main__":
    print("MELTORA BACKEND STARTING...")
    app.run(host="127.0.0.1", port=5000, debug=True)