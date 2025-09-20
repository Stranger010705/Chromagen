import streamlit as st
from PIL import Image
import io

# --- Title ---
st.title("ChromaGen: AI-Powered Pill Verification")
st.write("Upload a pill image or use your webcam to check its authenticity.")

# --- Image Upload ---
uploaded_file = st.file_uploader("Upload a pill image", type=["png", "jpg", "jpeg"])

# --- Webcam Capture (optional) ---
use_camera = st.checkbox("Use Webcam Capture (Experimental)")

if use_camera:
    picture = st.camera_input("Take a picture of the pill")
    if picture:
        uploaded_file = picture

# --- Display Uploaded Image ---
if uploaded_file:
    image = Image.open(uploaded_file)
    st.image(image, caption="Uploaded Pill Image", use_column_width=True)

    # --- Call backend / ML function ---
    # Placeholder function; replace with actual ML inference
    def classify_pill(img):
        # Example dummy output
        return {"result": "Legit", "confidence": 92}

    prediction = classify_pill(image)
    st.subheader("Prediction Result:")
    st.write(f"Status: **{prediction['result']}**")
    st.write(f"Confidence: **{prediction['confidence']}%**")
