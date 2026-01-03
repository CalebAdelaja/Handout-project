// Common JavaScript functions used across the application

// Initialize Firebase and Supabase (load from config files)
let firebaseApp, db, auth, storage;
let supabaseClient;

// Load configuration files
async function loadConfig() {
    // These should be loaded from actual config files
    // For now, we'll use placeholder initialization
    console.log('Loading configuration...');
}

// Authentication helper functions
function getCurrentUser() {
    return new Promise((resolve, reject) => {
        if (auth) {
            auth.onAuthStateChanged((user) => {
                resolve(user);
            });
        } else {
            resolve(null);
        }
    });
}

function getUserRole() {
    return localStorage.getItem('userRole') || null;
}

function setUserRole(role) {
    localStorage.setItem('userRole', role);
}

function logout() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userEmail');
    window.location.href = '/auth/login.html';
}

// API helper functions
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        // Try the API endpoint
        const apiUrl = `/backend/php/api/${endpoint}`;
        const response = await fetch(apiUrl, options);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        // Handle both {success: true, data: [...]} and direct array responses
        if (result.success && result.data !== undefined) {
            return result;
        }
        // If it's already the data format, wrap it
        if (Array.isArray(result) || (result && !result.success)) {
            return { success: true, data: result };
        }
        return result;
    } catch (error) {
        console.error('API Error:', error);
        // Return mock data for testing if API fails
        if (endpoint.includes('handouts/list')) {
            return {
                success: true,
                data: [
                    {
                        id: '1',
                        title: 'Introduction to Computer Science',
                        courseCode: 'CS101',
                        lecturerName: 'Dr. John Doe',
                        price: 5000,
                        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                        description: 'Basic concepts of computer science',
                        fileType: 'pdf',
                        createdAt: new Date().toISOString()
                    }
                ]
            };
        }
        throw error;
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Countdown timer
function startCountdown(endDate, elementId) {
    const end = new Date(endDate).getTime();
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = end - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById(elementId).innerHTML = "EXPIRED";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById(elementId).innerHTML = 
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
}

// Show alert message
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Try to find alert container, otherwise use body
    const alertContainer = document.getElementById('alertContainer');
    const container = alertContainer || document.querySelector('.container') || document.body;
    
    if (alertContainer) {
        alertContainer.innerHTML = '';
        alertContainer.appendChild(alertDiv);
    } else {
        container.insertBefore(alertDiv, container.firstChild);
    }
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Show loading spinner
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<div class="spinner"></div>';
    }
}

// File upload helper
async function uploadFile(file, path) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('path', path);

    try {
        const response = await fetch('/backend/php/api/upload.php', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Upload Error:', error);
        throw error;
    }
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate form
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Check authentication on page load
async function checkAuth(requiredRole = null) {
    const role = getUserRole();
    const userId = localStorage.getItem('userId');
    
    // For mock server, just check localStorage
    if (!userId || !role) {
        window.location.href = '/auth/login.html';
        return false;
    }
    
    if (requiredRole && role !== requiredRole) {
        window.location.href = '/';
        return false;
    }
    
    return true;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadConfig();
});

