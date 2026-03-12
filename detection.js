// Detection page JavaScript
let selectedFile = null;
let currentPrediction = null;

// DOM Elements
const dropArea = document.getElementById('dropArea');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const analyzeBtn = document.getElementById('analyzeBtn');
const resetBtn = document.getElementById('resetBtn');
const processing = document.getElementById('processing');
const resultSection = document.getElementById('resultSection');
const resultContent = document.getElementById('resultContent');
const saveBtn = document.getElementById('saveBtn');

// Form Elements
const patientForm = document.getElementById('patientForm');
const patientName = document.getElementById('patientName');
const patientAge = document.getElementById('patientAge');
const patientGender = document.getElementById('patientGender');
const patientId = document.getElementById('patientId');
const notes = document.getElementById('notes');

// Prediction class colors
const classColors = {
    'No_DR': { bg: '#c6f6d5', color: '#22543d', label: 'No DR' },
    'Mild': { bg: '#fef5c3', color: '#744210', label: 'Mild' },
    'Moderate': { bg: '#bee3f8', color: '#1a365d', label: 'Moderate' },
    'Severe': { bg: '#e9d8fd', color: '#44337a', label: 'Severe' },
    'Proliferate_DR': { bg: '#fed7d7', color: '#742a2a', label: 'Proliferative DR' }
};

// Custom Notification System
function showNotification(message, type = 'info', duration = 4000) {
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    
    const icons = {
        success: '<path d="M12 2 L22 12 L12 22 L2 12 Z" stroke="white" stroke-width="2" fill="none"/><path d="M8 12 L11 15 L16 9" stroke="white" stroke-width="2" fill="none"/>',
        error: '<circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="none"/><path d="M8 8 L16 16 M16 8 L8 16" stroke="white" stroke-width="2"/>',
        warning: '<path d="M12 2 L22 20 L2 20 Z" stroke="white" stroke-width="2" fill="none"/><path d="M12 10 L12 14 M12 17 L12 17" stroke="white" stroke-width="2"/>',
        info: '<circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="none"/><path d="M12 8 L12 8 M12 11 L12 16" stroke="white" stroke-width="2"/>'
    };
    
    const titles = {
        success: 'Success',
        error: 'Error',
        warning: 'Warning',
        info: 'Information'
    };
    
    notification.innerHTML = `
        <div class="notification-icon ${type}">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                ${icons[type]}
            </svg>
        </div>
        <div class="notification-content">
            <div class="notification-title">${titles[type]}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    });
    
    if (duration > 0) {
        setTimeout(() => {
            notification.classList.add('hide');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
}

function showConfirm(message, onConfirm, title = 'Confirm Action') {
    const overlay = document.createElement('div');
    overlay.className = 'custom-confirm-overlay';
    
    overlay.innerHTML = `
        <div class="custom-confirm-dialog">
            <div class="confirm-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 4 L28 26 L4 26 Z" stroke="white" stroke-width="2" fill="none"/>
                    <path d="M16 12 L16 18 M16 22 L16 22" stroke="white" stroke-width="2"/>
                </svg>
            </div>
            <div class="confirm-title">${title}</div>
            <div class="confirm-message">${message}</div>
            <div class="confirm-buttons">
                <button class="confirm-btn confirm-btn-no">Cancel</button>
                <button class="confirm-btn confirm-btn-yes">Confirm</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    const yesBtn = overlay.querySelector('.confirm-btn-yes');
    const noBtn = overlay.querySelector('.confirm-btn-no');
    
    yesBtn.addEventListener('click', () => {
        overlay.remove();
        if (onConfirm) onConfirm();
    });
    
    noBtn.addEventListener('click', () => {
        overlay.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.remove();
        }
    });
}

// Drag and drop events
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    dropArea.addEventListener(eventName, () => {
        dropArea.classList.add('highlight');
    });
});

['dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, () => {
        dropArea.classList.remove('highlight');
    });
});

dropArea.addEventListener('drop', handleDrop);
fileInput.addEventListener('change', handleFileSelect);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

function handleFileSelect(e) {
    const files = e.target.files;
    handleFiles(files);
}

function handleFiles(files) {
    if (files.length === 0) return;
    
    const file = files[0];
    if (!file.type.startsWith('image/')) {
        showNotification('Please upload a valid image file', 'error');
        return;
    }
    
    selectedFile = file;
    displayImage(file);
    
    // Enable analyze button if form is valid
    if (patientForm.checkValidity()) {
        analyzeBtn.disabled = false;
    }
}

function displayImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Retinal Image">`;
    };
    reader.readAsDataURL(file);
}

// Form validation
[patientName, patientAge, patientGender].forEach(input => {
    input.addEventListener('input', () => {
        if (patientForm.checkValidity() && selectedFile) {
            analyzeBtn.disabled = false;
        } else {
            analyzeBtn.disabled = true;
        }
    });
});

// Analyze button
analyzeBtn.addEventListener('click', async () => {
    if (!selectedFile || !patientForm.checkValidity()) {
        showNotification('Please fill all required fields and upload an image', 'warning');
        return;
    }
    
    // Hide result section and show processing
    resultSection.classList.add('hidden');
    processing.classList.remove('hidden');
    
    const formData = new FormData();
    formData.append('image', selectedFile);
    
    try {
        const response = await fetch('http://127.0.0.1:5000/predict', {
            method: 'POST',
            body: formData
        });
        
        processing.classList.add('hidden');
        
        if (!response.ok) {
            const errData = await response.json();
            showNotification(`${errData.error || 'Prediction failed'}`, 'error');
            return;
        }
        
        const data = await response.json();
        let pred = data.prediction;
        
        // Clean prediction output
        if (pred) {
            const match = pred.match(/([A-Za-z_]+)$/);
            if (match) pred = match[1];
        }
        
        // Store current prediction
        currentPrediction = {
            prediction: pred,
            patientName: patientName.value,
            patientAge: patientAge.value,
            patientGender: patientGender.value,
            patientId: patientId.value || 'N/A',
            notes: notes.value || 'None',
            date: new Date().toISOString(),
            image: await fileToBase64(selectedFile)
        };
        
        displayResults(pred);
        
    } catch (err) {
        processing.classList.add('hidden');
        showNotification(`${err.message}`, 'error');
    }
});

function displayResults(prediction) {
    const predClass = classColors[prediction] || classColors['Moderate'];
    
    resultContent.innerHTML = `
        <div class="result-row">
            <span class="result-label">Patient Name:</span>
            <span class="result-value">${patientName.value}</span>
        </div>
        <div class="result-row">
            <span class="result-label">Age:</span>
            <span class="result-value">${patientAge.value} years</span>
        </div>
        <div class="result-row">
            <span class="result-label">Gender:</span>
            <span class="result-value">${patientGender.value}</span>
        </div>
        <div class="result-row">
            <span class="result-label">Patient ID:</span>
            <span class="result-value">${patientId.value || 'N/A'}</span>
        </div>
        <div class="result-row">
            <span class="result-label">Analysis Date:</span>
            <span class="result-value">${new Date().toLocaleString()}</span>
        </div>
        <div style="text-align: center; margin: 2rem 0;">
            <div class="prediction-badge" style="background: ${predClass.bg}; color: ${predClass.color};">
                ${predClass.label}
            </div>
        </div>
        ${notes.value ? `
        <div class="result-row">
            <span class="result-label">Notes:</span>
            <span class="result-value">${notes.value}</span>
        </div>
        ` : ''}
    `;
    
    resultSection.classList.remove('hidden');
}

// Save to history
saveBtn.addEventListener('click', () => {
    if (!currentPrediction) {
        showNotification('No prediction to save', 'warning');
        return;
    }
    
    // Get existing history
    let history = JSON.parse(localStorage.getItem('drHistory') || '[]');
    
    // Add new record
    history.push({
        id: Date.now(),
        ...currentPrediction
    });
    
    // Save to localStorage
    localStorage.setItem('drHistory', JSON.stringify(history));
    
    showNotification('Record saved to history successfully!', 'success');
    
    // Ask if user wants to continue or view history
    setTimeout(() => {
        showConfirm('Record saved! Do you want to view history?', () => {
            window.location.href = 'history.html';
        }, 'View History');
    }, 500);
});

// Reset button
resetBtn.addEventListener('click', () => {
    showConfirm('Are you sure you want to reset? All current data will be lost.', () => {
        patientForm.reset();
        fileInput.value = '';
        imagePreview.innerHTML = '';
        resultSection.classList.add('hidden');
        processing.classList.add('hidden');
        selectedFile = null;
        currentPrediction = null;
        analyzeBtn.disabled = true;
    }, 'Reset Form');
});

// Helper function to convert file to base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}
