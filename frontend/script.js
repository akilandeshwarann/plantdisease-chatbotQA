let step = 0;
let answers = {};
let imageFile;

const chat = document.getElementById("chatBox");

function addMessage(text, cls) {
    let p = document.createElement("p");
    p.className = cls;
    p.innerText = text;
    chat.appendChild(p);
    chat.scrollTop = chat.scrollHeight;
}

addMessage("Bot: Upload an image to start 📷", "bot");

document.getElementById("imageInput").addEventListener("change", () => {
    imageFile = document.getElementById("imageInput").files[0];
    addMessage("User: Image uploaded", "user");
    addMessage("Bot: Is there any visible damage?", "bot");
    step = 1;
});

function sendAnswer(ans) {
    if (step === 1) {
        answers.q1 = ans;
        addMessage("User: " + ans, "user");
        addMessage("Bot: Is the color abnormal?", "bot");
        step = 2;
    } 
    else if (step === 2) {
        answers.q2 = ans;
        addMessage("User: " + ans, "user");
        sendToBackend();
        step = 3;
    }
}

function sendToBackend() {
    let formData = new FormData();
    formData.append("image", imageFile);
    formData.append("q1", answers.q1);
    formData.append("q2", answers.q2);

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        addMessage(`Bot: Result → ${data.result}`, "bot");
        addMessage(`Bot: Confidence → ${data.confidence}%`, "bot");
    });
}
