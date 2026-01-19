import cv2
import numpy as np
from PIL import Image
import pydicom
import random

def preprocess_image(file_path):
    if file_path.endswith('.dcm'):
        ds = pydicom.dcmread(file_path)
        img = ds.pixel_array
        img = cv2.resize(img, (224, 224))
        img = np.stack([img] * 3, axis=-1)  # Convert to 3 channels
    else:
        img = cv2.imread(file_path)
        img = cv2.resize(img, (224, 224))
    img = img / 255.0  # Normalize
    return img

def analyze_scan(file_path):
    # Dummy ML model - replace with real TensorFlow model
    img = preprocess_image(file_path)
    # Simulate prediction
    categories = ["Normal", "Mild Cognitive Impairment", "Alzheimer’s Disease"]
    result = random.choice(categories)
    confidence = random.uniform(0.7, 0.95)
    explanation = f"Based on the scan, there is a {confidence:.2%} probability of {result}."
    return {"result": result, "confidence": confidence, "explanation": explanation}