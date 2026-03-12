from flask import Flask, request, jsonify
import subprocess
from werkzeug.utils import secure_filename
from flask_cors import CORS
from PIL import Image
import tempfile
import os
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Path to the JSON file for storing patient data
DATA_FILE = 'patient_data.json'

def load_patient_data():
    """Load patient data from JSON file"""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return []

def save_patient_data(data):
    """Save patient data to JSON file"""
    with open(DATA_FILE, 'w') as f:
        json.dump(data, f, indent=2)

@app.route('/', methods=['GET'])
def home():
    return '<h2>Diabetic Retinopathy Detection API</h2><p>Use the /predict endpoint to POST an image and get a prediction.</p>'

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    file = request.files['image']
    filename = secure_filename(file.filename)
    # Save to a temporary file for prediction only
    with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(filename)[1]) as tmp:
        file.save(tmp.name)
        tmp_path = tmp.name
    # Check if the uploaded file is a valid image
    try:
        with Image.open(tmp_path) as img:
            img.verify()
    except Exception as e:
        os.remove(tmp_path)
        return jsonify({'error': f'Uploaded file is not a valid image: {str(e)}'}), 400
    try:
        result = subprocess.check_output(
            ['python', 'run_workflow.py', tmp_path],
            stderr=subprocess.STDOUT,
            text=True
        ).strip()
        predicted_class = result
        os.remove(tmp_path)
        return jsonify({'prediction': predicted_class})
    except subprocess.CalledProcessError as e:
        os.remove(tmp_path)
        return jsonify({'error': e.output}), 500

@app.route('/save_record', methods=['POST'])
def save_record():
    """Save patient record to JSON file"""
    try:
        data = request.json
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Load existing data
        records = load_patient_data()
        
        # Add timestamp and ID if not present
        if 'id' not in data:
            data['id'] = int(datetime.now().timestamp() * 1000)
        if 'date' not in data:
            data['date'] = datetime.now().isoformat()
        
        # Add new record
        records.append(data)
        
        # Save to file
        save_patient_data(records)
        
        return jsonify({'success': True, 'message': 'Record saved successfully', 'id': data['id']})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/get_records', methods=['GET'])
def get_records():
    """Get all patient records"""
    try:
        records = load_patient_data()
        return jsonify({'records': records})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/delete_record/<int:record_id>', methods=['DELETE'])
def delete_record(record_id):
    """Delete a specific patient record"""
    try:
        records = load_patient_data()
        records = [r for r in records if r.get('id') != record_id]
        save_patient_data(records)
        return jsonify({'success': True, 'message': 'Record deleted successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/clear_records', methods=['DELETE'])
def clear_records():
    """Clear all patient records"""
    try:
        save_patient_data([])
        return jsonify({'success': True, 'message': 'All records cleared successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
