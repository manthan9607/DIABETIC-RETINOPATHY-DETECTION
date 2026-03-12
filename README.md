# Diabetic Retinopathy Detection System

A professional web-based application for detecting diabetic retinopathy using AI-powered image analysis. This system features a modern multi-page interface with patient data management and history tracking.

## 🌟 Features

- **Modern Multi-Page Interface**
  - Home page with system information
  - Detection page for analyzing retinal images
  - History page for viewing and managing patient records

- **Patient Data Management**
  - Store patient information (name, age, gender, ID)
  - Add custom notes for each analysis
  - View complete patient history
  - Search and filter records
  - Delete individual or all records

- **AI-Powered Detection**
  - Detects 5 stages of diabetic retinopathy:
    - No DR
    - Mild
    - Moderate
    - Severe
    - Proliferative DR

- **Data Storage**
  - Browser LocalStorage for client-side storage
  - JSON file backup on server
  - Image data saved with records

## ⚡ Quick Start (TL;DR)

### Automated Setup (Windows - Easiest!)

Simply double-click `setup_environment.bat` and it will:
- Check Python 3.12 installation
- Create virtual environment
- Install all dependencies
- Verify everything works

### Manual Setup

```cmd
# 1. Create virtual environment with Python 3.12
py -3.12 -m venv venv

# 2. Activate virtual environment
venv\Scripts\activate

# 3. Install dependencies (choose one)
pip install -r requirements.txt
# OR
pip install flask flask-cors pillow inference-sdk

# 4. Start server
python server.py

# 5. Open home.html in your browser
```

## 📋 Prerequisites

- **Python 3.12 or higher** (Recommended: Python 3.12.7)
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for AI model API)
- Git (optional, for version control)

## 🚀 Installation & Setup

### Step 1: Verify Python 3.12 Installation

First, check if Python 3.12 is installed on your system:

```cmd
py -3.12 --version
```

If not installed, download Python 3.12 from [python.org](https://www.python.org/downloads/)

### Step 2: Create Virtual Environment

It's highly recommended to use a virtual environment to isolate project dependencies:

```cmd
# Navigate to project directory
cd path\to\project

# Create virtual environment with Python 3.12
py -3.12 -m venv venv
```

This creates a `venv` folder containing an isolated Python 3.12 environment.

### Step 3: Activate Virtual Environment

**On Windows (CMD):**
```cmd
venv\Scripts\activate
```

**On Windows (PowerShell):**
```powershell
venv\Scripts\Activate.ps1
```

**On Linux/Mac:**
```bash
source venv/bin/activate
```

You'll see `(venv)` prefix in your terminal when activated.

### Step 4: Install Required Packages

With the virtual environment activated, install all dependencies:

**Option A: Install from requirements.txt (Recommended)**
```cmd
pip install -r requirements.txt
```

**Option B: Install packages individually**
```cmd
pip install flask flask-cors pillow inference-sdk
```

**Core Packages:**
- `flask` (3.1.2+) - Web framework
- `flask-cors` (6.0.1+) - Cross-Origin Resource Sharing
- `pillow` (11.3.0+) - Image processing
- `inference-sdk` (0.58.1+) - Roboflow AI inference

**Additional dependencies (auto-installed):**
- numpy (2.2.6) - Numerical computing
- opencv-python (4.10.0.84) - Computer vision
- scipy (1.16.2) - Scientific computing
- matplotlib (3.10.6) - Data visualization
- requests (2.32.5) - HTTP library
- aiohttp (3.10.11) - Async HTTP client
- And 30+ more supporting packages

### Step 5: Verify Installation

Test that all packages are installed correctly:

```cmd
python -c "import flask, flask_cors, PIL, inference_sdk; print('✅ All packages installed successfully!')"
```

### Step 6: Verify Project Files

Ensure the following files are present:
- `home.html` - Home page
- `detection.html` - Detection page
- `history.html` - History page
- `home-styles.css` - Stylesheet for all pages
- `detection.js` - JavaScript for detection page
- `history.js` - JavaScript for history page
- `server.py` - Flask backend server
- `run_workflow.py` - AI inference script
- `venv/` - Virtual environment folder (after setup)

## 🎯 Usage

### Starting the Application

**Important:** Always activate the virtual environment before running the application!

#### Method 1: Using Virtual Environment (Recommended)

1. **Activate Virtual Environment**
   ```cmd
   venv\Scripts\activate
   ```

2. **Start the Backend Server**
   ```cmd
   python server.py
   ```
   The server will start at `http://127.0.0.1:5000`

3. **Open the Application**
   - Open `home.html` in your web browser
   - Or navigate to any page directly:
     - `home.html` - Home page
     - `detection.html` - Start detection
     - `history.html` - View records

#### Method 2: Direct Python 3.12 Execution (Without Activation)

If you don't want to activate the venv, run directly:

```cmd
venv\Scripts\python.exe server.py
```

#### Method 3: Using Batch File

You can create a `start_server.bat` file with:

```batch
@echo off
echo Starting Diabetic Retinopathy Detection Server...
echo.
venv\Scripts\python.exe server.py
pause
```

Then simply double-click `start_server.bat` to start the server.

#### Stopping the Server

To stop the Flask server:
- Press `CTRL + C` in the terminal
- Close the terminal window

#### Deactivating Virtual Environment

When you're done working:

```cmd
deactivate
```

This returns you to your system's default Python environment.

### Managing Dependencies

#### View Installed Packages
```cmd
pip list
```

#### Create Requirements File
```cmd
pip freeze > requirements.txt
```

#### Install from Requirements File
```cmd
pip install -r requirements.txt
```

#### Update a Specific Package
```cmd
pip install --upgrade flask
```

#### Update All Packages
```cmd
pip list --outdated
pip install --upgrade package_name
```

### Using the Detection Page

1. **Enter Patient Information**
   - Patient Name (required)
   - Age (required)
   - Gender (required)
   - Patient ID (optional)
   - Notes (optional)

2. **Upload Retinal Image**
   - Drag & drop an image to the upload area
   - Or click "Choose Image" to select a file
   - Supported formats: JPG, PNG, JPEG

3. **Analyze Image**
   - Click "Analyze Image" button
   - Wait for AI processing (usually 3-5 seconds)
   - View results showing detected stage

4. **Save to History**
   - Click "Save to History" to store the record
   - Records are saved both locally and on server

5. **Reset**
   - Click "Reset" to clear form and start over

### Using the History Page

1. **View All Records**
   - See complete list of all patient records
   - View statistics dashboard

2. **Search Records**
   - Search by patient name or ID
   - Results update in real-time

3. **Filter Records**
   - Filter by DR stage
   - Sort by date or name

4. **View Details**
   - Click on any record to see full details
   - View original retinal image
   - See all patient information

5. **Delete Records**
   - Delete individual records
   - Clear all history with one click

## 📊 Data Storage

### LocalStorage (Browser)
- All patient records are stored in browser LocalStorage
- Data persists across sessions
- Stored as JSON format
- Includes base64-encoded images

### JSON File (Server)
- Records can be saved to `patient_data.json` on the server
- Automatic backup of all patient data
- Easy to export and backup

### API Endpoints

- `POST /predict` - Analyze retinal image
- `POST /save_record` - Save patient record
- `GET /get_records` - Retrieve all records
- `DELETE /delete_record/<id>` - Delete specific record
- `DELETE /clear_records` - Clear all records

## 🎨 Design Features

- **Gradient Backgrounds** - Modern purple gradient theme
- **Responsive Design** - Works on desktop and mobile
- **Smooth Animations** - Floating elements and transitions
- **Color-Coded Predictions** - Each DR stage has unique color
- **Interactive Cards** - Hover effects and smooth interactions
- **Professional Icons** - SVG icons throughout
- **Modal Dialogs** - For detailed record viewing

## � Project Structure

```
diabetic-retinopathy-detection/
│
├── venv/                          # Virtual environment (Python 3.12)
│   ├── Scripts/                   # Executables (Windows)
│   └── Lib/                       # Installed packages
│
├── uploads/                       # Temporary upload directory
│
├── home.html                      # Home page (landing)
├── detection.html                 # Detection/analysis page
├── history.html                   # Patient history page
│
├── home-styles.css                # Main stylesheet
├── styles.css                     # Additional styles
│
├── detection.js                   # Detection page logic
├── history.js                     # History page logic
├── app.js                         # Common application logic
│
├── server.py                      # Flask backend server
├── run_workflow.py                # AI inference script
│
├── patient_data.json              # Patient records database
├── requirements.txt               # Python dependencies
├── start_server.bat               # Quick start script (Windows)
│
└── README.md                      # This file
```

## �📱 Pages Overview

### Home Page (home.html)
- Hero section with call-to-action
- Features showcase
- System information
- About diabetic retinopathy
- Statistics display

### Detection Page (detection.html)
- Patient information form
- Image upload with drag & drop
- Real-time preview
- Analysis results
- Save functionality

### History Page (history.html)
- Statistics dashboard
- Search and filter options
- Records grid display
- Detailed record view modal
- Delete functionality

## 🔧 Configuration

### Python Environment
- **Python Version**: 3.12.7 (recommended)
- **Virtual Environment**: `venv/` folder
- **Package Manager**: pip (comes with Python)

### AI Model Settings
Edit `run_workflow.py` to configure:
- **API URL**: `https://detect.roboflow.com`
- **API Key**: Your Roboflow API key
- **Workspace name**: `beatfeature`
- **Workflow ID**: `custom-workflow`

### Server Settings
Edit `server.py` to configure:
- **Port number**: 5000 (default)
- **Host**: 127.0.0.1 (localhost)
- **Debug mode**: Enabled by default
- **CORS settings**: Allowed for all origins
- **Data file location**: `patient_data.json`

### Environment Variables (Optional)
You can create a `.env` file for sensitive data:
```env
ROBOFLOW_API_KEY=your_api_key_here
FLASK_PORT=5000
FLASK_DEBUG=True
```

## 🛡️ Security & Privacy

- All data stored locally by default
- No external data transmission (except AI API)
- Patient images encoded in base64
- Secure file handling with validation

## 📝 Project Information

- **Type**: College Project
- **Institution**: MIT
- **Purpose**: Diabetic Retinopathy Detection
- **Year**: 2025

## 🐛 Troubleshooting

### Virtual Environment Issues

**Problem: `venv\Scripts\activate` not working**
- Solution: Use full path: `C:\path\to\project\venv\Scripts\activate`
- Or use: `venv\Scripts\python.exe server.py` directly

**Problem: "Python was not found"**
- Solution: Ensure Python 3.12 is installed and added to PATH
- Or use: `py -3.12 -m venv venv` to create venv

**Problem: PowerShell execution policy error**
- Solution: Run PowerShell as Administrator and execute:
  ```powershell
  Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
  ```

**Problem: Package installation fails**
- Solution: Update pip first:
  ```cmd
  venv\Scripts\python.exe -m pip install --upgrade pip
  ```
- Then retry package installation

**Problem: Wrong Python version in venv**
- Solution: Delete venv and recreate:
  ```cmd
  rmdir /s /q venv
  py -3.12 -m venv venv
  venv\Scripts\python.exe -m pip install flask flask-cors pillow inference-sdk
  ```

### Server Won't Start
- Check if Python 3.12 is installed correctly: `py -3.12 --version`
- Verify all packages are installed: `venv\Scripts\python.exe -m pip list`
- Ensure port 5000 is not in use
- Activate virtual environment before running
- Check for firewall blocking the port

### Prediction Fails
- Check internet connection
- Verify API key in `run_workflow.py`
- Ensure image is valid retinal fundus image
- Check if inference-sdk is properly installed

### Records Not Saving
- Check browser console for errors (F12)
- Ensure LocalStorage is enabled in browser
- Verify server is running for backend save
- Check `patient_data.json` file permissions

### Image Won't Upload
- Check file format (JPG, PNG only)
- Ensure file size is reasonable (<10MB)
- Verify file is not corrupted
- Try converting image to PNG format

### Import Errors
- Ensure virtual environment is activated
- Reinstall packages: `pip install --force-reinstall flask flask-cors pillow inference-sdk`
- Check Python version: `python --version` (should be 3.12.x)

## � Technical Details

### Python Version Compatibility
- **Primary Version**: Python 3.12.7 (tested and recommended)
- **Minimum Version**: Python 3.7
- **Maximum Version**: Python 3.14 (latest tested)

### Why Python 3.12?
- **Performance**: 5-10% faster than Python 3.11
- **Stability**: Mature release with excellent package support
- **Features**: Modern Python features and syntax
- **Compatibility**: All required packages work flawlessly
- **Long-term Support**: Maintained until 2028

### Virtual Environment Benefits
- **Isolation**: Project dependencies don't affect system Python
- **Reproducibility**: Same environment across different machines
- **Clean**: Easy to delete and recreate without affecting system
- **Version Control**: Can switch Python versions per project
- **Best Practice**: Industry standard for Python development

## 🔄 Version History

### Version 1.0.0 (2025)
- Initial release
- Multi-page interface
- AI-powered detection
- Patient data management
- LocalStorage integration
- Server-side backup
- Python 3.12 virtual environment support

## �📄 License

This is a college project for educational purposes.

## 👥 Credits

Made with ❤️ by Pro MIT Students

**Special Thanks:**
- Roboflow for AI inference API
- Flask community for web framework
- Python community for excellent libraries

---

## ⚠️ Important Notes

1. **Educational Purpose**: This system is for educational purposes only. Always consult with medical professionals for actual diagnosis and treatment.

2. **Virtual Environment**: Always use the virtual environment to avoid package conflicts.

3. **Python Version**: Stick with Python 3.12 for best compatibility and performance.

4. **API Key**: Keep your Roboflow API key secure and don't commit it to public repositories.

5. **Data Privacy**: Patient data is stored locally. Handle with appropriate care and comply with privacy regulations.

6. **Internet Required**: AI inference requires internet connection to Roboflow API.

---

**For support or questions, refer to the Troubleshooting section or contact the development team.**
