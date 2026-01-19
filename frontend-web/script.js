let token = '';

function showRegister() {
    document.getElementById('login').classList.add('hidden');
    document.getElementById('register').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('register').classList.add('hidden');
    document.getElementById('login').classList.remove('hidden');
}

async function register() {
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    try {
        const response = await fetch('http://localhost:8000/register?email=' + encodeURIComponent(email) + '&password=' + encodeURIComponent(password), {
            method: 'POST'
        });
        
        if (response.ok) {
            alert('Registration successful! Please login.');
            document.getElementById('regEmail').value = '';
            document.getElementById('regPassword').value = '';
            document.getElementById('register').classList.add('hidden');
            document.getElementById('login').classList.remove('hidden');
            document.getElementById('email').value = email;
        } else {
            const error = await response.json();
            alert('Registration failed: ' + (error.detail || 'Unknown error'));
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    try {
        const response = await fetch('http://localhost:8000/token?email=' + encodeURIComponent(email) + '&password=' + encodeURIComponent(password), {
            method: 'POST'
        });
        
        if (response.ok) {
            const data = await response.json();
            token = data.access_token;
            document.getElementById('login').classList.add('hidden');
            document.getElementById('main').classList.remove('hidden');
            document.getElementById('email').value = '';
            document.getElementById('password').value = '';
        } else {
            alert('Login failed: Invalid email or password');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function uploadScan() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    
    if (!file) {
        alert('Please select a file');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await fetch('http://localhost:8000/analyze', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer ' + token
            },
            body: formData
        });
        
        if (response.ok) {
            const result = await response.json();
            const resultDiv = document.getElementById('result');
            resultDiv.innerHTML = `
                <h3>Analysis Result</h3>
                <p><strong>Condition:</strong> ${result.result}</p>
                <p><strong>Confidence:</strong> ${(result.confidence * 100).toFixed(2)}%</p>
                <p><strong>Explanation:</strong> ${result.explanation}</p>
            `;
            resultDiv.classList.remove('hidden');
            fileInput.value = '';
        } else {
            alert('Upload failed: ' + response.statusText);
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function viewHistory() {
    try {
        const response = await fetch('http://localhost:8000/scans', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        
        if (response.ok) {
            const scans = await response.json();
            const historyDiv = document.getElementById('history');
            
            if (scans.length === 0) {
                historyDiv.innerHTML = '<h3>Scan History</h3><p>No scans yet.</p>';
            } else {
                let html = '<h3>Scan History</h3>';
                scans.forEach(scan => {
                    const date = new Date(scan.created_at).toLocaleDateString();
                    html += `
                        <div class="scan-item">
                            <p class="filename">📁 ${scan.filename}</p>
                            <p><strong>Result:</strong> ${scan.result}</p>
                            <p class="confidence">Confidence: ${(scan.confidence * 100).toFixed(2)}%</p>
                            <p class="date">${date}</p>
                        </div>
                    `;
                });
                historyDiv.innerHTML = html;
            }
            
            historyDiv.classList.remove('hidden');
        } else {
            alert('Failed to load history');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

function logout() {
    token = '';
    document.getElementById('main').classList.add('hidden');
    document.getElementById('login').classList.remove('hidden');
    document.getElementById('fileInput').value = '';
    document.getElementById('result').classList.add('hidden');
    document.getElementById('history').classList.add('hidden');
}