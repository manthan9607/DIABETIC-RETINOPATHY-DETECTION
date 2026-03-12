// Drag & drop logic and prediction
let selectedFile = null;
const dropArea = document.getElementById('drop-area');
const fileElem = document.getElementById('fileElem');
const preview = document.getElementById('preview');
const predictBtn = document.getElementById('predictBtn');
const resultDiv = document.getElementById('result');
const processingDiv = document.getElementById('processing');

// Color mapping for classes
const classColors = {
    'Mild': '#FFD700',         // Gold
    'Moderate': '#1E90FF',    // Dodger Blue
    'No_DR': '#32CD32',       // Lime Green
    'Proliferate_DR': '#FF4500', // Orange Red
    'Severe': '#8A2BE2'       // Blue Violet
};

['dragenter', 'dragover'].forEach(eventName => {
    dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropArea.classList.add('highlight');
    }, false);
});
['dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropArea.classList.remove('highlight');
    }, false);
});
dropArea.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
});

function handleFiles(files) {
    if (!files || !files[0]) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) {
        resultDiv.textContent = 'Please upload a valid image file.';
        return;
    }
    selectedFile = file;
    preview.innerHTML = '';
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    preview.appendChild(img);
    predictBtn.disabled = false;
    resultDiv.textContent = '';
}

predictBtn.addEventListener('click', async () => {
    if (!selectedFile) return;
    resultDiv.textContent = '';
    processingDiv.style.display = 'block'; // Show processing message
    const formData = new FormData();
    formData.append('image', selectedFile);
    try {
        const response = await fetch('http://127.0.0.1:5000/predict', {
            method: 'POST',
            body: formData
        });
        processingDiv.style.display = 'none'; // Hide processing message
        if (!response.ok) {
            const errData = await response.json();
            resultDiv.innerHTML = `<span style='color:#e53e3e;'>Error: ${errData.error || 'Prediction failed'}</span>`;
            return;
        }
        const data = await response.json();
        // Extract only the last word as the predicted class
        let pred = data.prediction;
        if (pred) {
            // Remove debug text if present
            const match = pred.match(/([A-Za-z_]+)$/);
            if (match) pred = match[1];
        }
        const color = classColors[pred] || '#2d3748';
        resultDiv.innerHTML = `
            <div style="display:inline-block;padding:18px 36px;background:linear-gradient(90deg,#e0e7ff 60%,#f6d365 100%);border-radius:12px;box-shadow:0 2px 8px rgba(49,130,206,0.10);font-size:1.3rem;font-weight:700;color:${color};letter-spacing:0.3px;animation:resultpop 1.1s cubic-bezier(.68,-0.55,.27,1.55);">
                Predicted Class: <span style="color:${color};font-weight:900;">${pred}</span>
            </div>
        `;
    } catch (err) {
        processingDiv.style.display = 'none';
        resultDiv.innerHTML = `<span style='color:#e53e3e;'>Error: ${err.message}</span>`;
    }
});