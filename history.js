// History page JavaScript
let allRecords = [];
let filteredRecords = [];

// DOM Elements
const recordsList = document.getElementById('recordsList');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const stageFilter = document.getElementById('stageFilter');
const sortFilter = document.getElementById('sortFilter');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const recordModal = document.getElementById('recordModal');
const modalContent = document.getElementById('modalContent');

// Stats elements
const totalRecords = document.getElementById('totalRecords');
const noDrCount = document.getElementById('noDrCount');
const drDetectedCount = document.getElementById('drDetectedCount');
const severeCount = document.getElementById('severeCount');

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

// Load history on page load
window.addEventListener('DOMContentLoaded', () => {
    loadHistory();
    updateStats();
});

function loadHistory() {
    allRecords = JSON.parse(localStorage.getItem('drHistory') || '[]');
    filteredRecords = [...allRecords];
    applyFilters();
    displayRecords();
}

function displayRecords() {
    if (filteredRecords.length === 0) {
        recordsList.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    recordsList.innerHTML = filteredRecords.map(record => {
        const predClass = classColors[record.prediction] || classColors['Moderate'];
        const date = new Date(record.date);
        
        return `
            <div class="record-item" onclick="showRecordDetails('${record.id}')">
                <div class="record-header">
                    <div class="record-patient-info">
                        <h3>${record.patientName}</h3>
                        <p>ID: ${record.patientId} | ${record.patientAge} years | ${record.patientGender}</p>
                    </div>
                    <div class="record-prediction" style="background: ${predClass.bg}; color: ${predClass.color};">
                        ${predClass.label}
                    </div>
                </div>
                <div class="record-details">
                    <div class="record-detail-item">
                        <span class="record-detail-label">Analysis Date</span>
                        <span class="record-detail-value">${date.toLocaleDateString()}</span>
                    </div>
                    <div class="record-detail-item">
                        <span class="record-detail-label">Time</span>
                        <span class="record-detail-value">${date.toLocaleTimeString()}</span>
                    </div>
                    <div class="record-detail-item">
                        <span class="record-detail-label">Notes</span>
                        <span class="record-detail-value">${record.notes.substring(0, 30)}${record.notes.length > 30 ? '...' : ''}</span>
                    </div>
                    <div class="record-detail-item" style="text-align: right;">
                        <button class="delete-btn" onclick="deleteRecord(event, '${record.id}')">Delete</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateStats() {
    totalRecords.textContent = allRecords.length;
    
    const noDr = allRecords.filter(r => r.prediction === 'No_DR').length;
    noDrCount.textContent = noDr;
    
    const drDetected = allRecords.filter(r => r.prediction !== 'No_DR').length;
    drDetectedCount.textContent = drDetected;
    
    const severe = allRecords.filter(r => 
        r.prediction === 'Severe' || r.prediction === 'Proliferate_DR'
    ).length;
    severeCount.textContent = severe;
}

function applyFilters() {
    let filtered = [...allRecords];
    
    // Search filter
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(record => 
            record.patientName.toLowerCase().includes(searchTerm) ||
            record.patientId.toLowerCase().includes(searchTerm)
        );
    }
    
    // Stage filter
    const stage = stageFilter.value;
    if (stage !== 'all') {
        filtered = filtered.filter(record => record.prediction === stage);
    }
    
    // Sort
    const sort = sortFilter.value;
    if (sort === 'newest') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sort === 'oldest') {
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sort === 'name') {
        filtered.sort((a, b) => a.patientName.localeCompare(b.patientName));
    }
    
    filteredRecords = filtered;
}

// Event listeners
searchInput.addEventListener('input', () => {
    applyFilters();
    displayRecords();
});

stageFilter.addEventListener('change', () => {
    applyFilters();
    displayRecords();
});

sortFilter.addEventListener('change', () => {
    applyFilters();
    displayRecords();
});

clearHistoryBtn.addEventListener('click', () => {
    showConfirm('Are you sure you want to clear all history? This action cannot be undone.', () => {
        showConfirm('This will permanently delete all patient records. Are you absolutely sure?', () => {
            localStorage.removeItem('drHistory');
            allRecords = [];
            filteredRecords = [];
            displayRecords();
            updateStats();
            showNotification('All history has been cleared', 'success');
        }, 'Final Confirmation');
    }, 'Clear All History');
});

function showRecordDetails(id) {
    const record = allRecords.find(r => r.id == id);
    if (!record) return;
    
    const predClass = classColors[record.prediction] || classColors['Moderate'];
    const date = new Date(record.date);
    
    modalContent.innerHTML = `
        <h2 style="margin-bottom: 1.5rem; color: #2d3748;">Patient Record Details</h2>
        <div style="text-align: center; margin-bottom: 2rem;">
            ${record.image ? `<img src="${record.image}" style="max-width: 100%; max-height: 300px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">` : ''}
        </div>
        <div class="result-row">
            <span class="result-label">Patient Name:</span>
            <span class="result-value">${record.patientName}</span>
        </div>
        <div class="result-row">
            <span class="result-label">Patient ID:</span>
            <span class="result-value">${record.patientId}</span>
        </div>
        <div class="result-row">
            <span class="result-label">Age:</span>
            <span class="result-value">${record.patientAge} years</span>
        </div>
        <div class="result-row">
            <span class="result-label">Gender:</span>
            <span class="result-value">${record.patientGender}</span>
        </div>
        <div class="result-row">
            <span class="result-label">Analysis Date:</span>
            <span class="result-value">${date.toLocaleString()}</span>
        </div>
        <div style="text-align: center; margin: 2rem 0;">
            <div class="prediction-badge" style="background: ${predClass.bg}; color: ${predClass.color};">
                Diagnosis: ${predClass.label}
            </div>
        </div>
        ${record.notes !== 'None' ? `
        <div class="result-row">
            <span class="result-label">Notes:</span>
            <span class="result-value">${record.notes}</span>
        </div>
        ` : ''}
        <div style="margin-top: 2rem; text-align: center;">
            <button class="delete-btn" onclick="deleteRecordFromModal('${record.id}')">Delete Record</button>
        </div>
    `;
    
    recordModal.classList.remove('hidden');
}

function deleteRecord(event, id) {
    event.stopPropagation();
    
    showConfirm('Are you sure you want to delete this record?', () => {
        allRecords = allRecords.filter(r => r.id != id);
        localStorage.setItem('drHistory', JSON.stringify(allRecords));
        applyFilters();
        displayRecords();
        updateStats();
        showNotification('Record deleted successfully', 'success');
    }, 'Delete Record');
}

function deleteRecordFromModal(id) {
    showConfirm('Are you sure you want to delete this record?', () => {
        allRecords = allRecords.filter(r => r.id != id);
        localStorage.setItem('drHistory', JSON.stringify(allRecords));
        recordModal.classList.add('hidden');
        applyFilters();
        displayRecords();
        updateStats();
        showNotification('Record deleted successfully', 'success');
    }, 'Delete Record');
}

// Close modal
document.querySelector('.close-modal').addEventListener('click', () => {
    recordModal.classList.add('hidden');
});

recordModal.addEventListener('click', (e) => {
    if (e.target === recordModal) {
        recordModal.classList.add('hidden');
    }
});
