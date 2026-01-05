from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image

app = Flask(__name__)

model = tf.keras.models.load_model("model.h5")

def preprocess_image(img):
    img = img.resize((224,224))
    img = np.array(img) / 255.0
    img = np.expand_dims(img, axis=0)
    return img

@app.route("/predict", methods=["POST"])
def predict():
    image = request.files["image"]
    q1 = request.form["q1"]  # yes/no
    q2 = request.form["q2"]

    img = Image.open(image).convert("RGB")
    img = preprocess_image(img)

    # Convert answers to numeric
    q1 = 1 if q1 == "yes" else 0
    q2 = 1 if q2 == "yes" else 0

    prediction = model.predict(img)
    class_id = np.argmax(prediction)

    return jsonify({
        "prediction": int(class_id)
    })

if __name__ == "__main__":
    app.run(debug=True)
