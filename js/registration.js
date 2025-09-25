// Enhanced Registration System for Madaar Events
class MadaarRegistrationSystem {
    constructor() {
        this.registrations = JSON.parse(localStorage.getItem('madaarRegistrations') || '[]');
        this.events = JSON.parse(localStorage.getItem('madaarEvents') || '[]');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadAvailableEvents();
        this.displayRegistrationHistory();
    }

    setupEventListeners() {
        // Registration form submission
        const registrationForm = document.getElementById('registrationForm');
        if (registrationForm) {
            registrationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegistration();
            });
        }

        // Event type change handler
        const eventTypeSelect = document.getElementById('eventType');
        if (eventTypeSelect) {
            eventTypeSelect.addEventListener('change', () => {
                this.updateEventDetails();
            });
        }

        // Form validation
        this.setupFormValidation();
    }

    setupFormValidation() {
        const inputs = document.querySelectorAll('input[required], select[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        this.clearFieldError(field);

        // Validation rules
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        if (field.id === 'phoneNumber' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        if (field.id === 'universityId' && value) {
            if (value.length < 3) {
                isValid = false;
                errorMessage = 'University ID must be at least 3 characters';
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.style.borderColor = '#dc3545';
        field.style.boxShadow = '0 0 0 2px rgba(220, 53, 69, 0.2)';
        
        // Create or update error message
        let errorDiv = field.parentNode.querySelector('.field-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            errorDiv.style.cssText = 'color: #dc3545; font-size: 0.8rem; margin-top: 0.25rem;';
            field.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        field.style.boxShadow = '';
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    loadAvailableEvents() {
        const eventTypeSelect = document.getElementById('eventType');
        if (!eventTypeSelect) return;

        // Clear existing options
        eventTypeSelect.innerHTML = '<option value="">Select an Event</option>';

        // Filter only upcoming and ongoing events
        const availableEvents = this.events.filter(event => 
            event.status === 'upcoming' || event.status === 'ongoing'
        );

        if (availableEvents.length === 0) {
            eventTypeSelect.innerHTML = '<option value="">No events available</option>';
            return;
        }

        // Add event options
        availableEvents.forEach(event => {
            const option = document.createElement('option');
            option.value = event.id;
            option.textContent = `${event.name} - ${new Date(event.date).toLocaleDateString()}`;
            eventTypeSelect.appendChild(option);
        });
    }

    updateEventDetails() {
        const eventTypeSelect = document.getElementById('eventType');
        const eventDetailsContainer = document.getElementById('eventDetails');
        
        if (!eventTypeSelect || !eventDetailsContainer) return;

        const selectedEventId = eventTypeSelect.value;
        if (!selectedEventId) {
            eventDetailsContainer.style.display = 'none';
            return;
        }

        const selectedEvent = this.events.find(event => event.id === selectedEventId);
        if (selectedEvent) {
            const registrationsCount = this.getEventRegistrationsCount(selectedEventId);
            const isFull = selectedEvent.maxRegistrations && registrationsCount >= selectedEvent.maxRegistrations;
            
            eventDetailsContainer.innerHTML = `
                <div class="event-details-card">
                    <h3>${selectedEvent.name}</h3>
                    <div class="event-info">
                        <p><i class="fas fa-calendar"></i> <strong>Date:</strong> ${new Date(selectedEvent.date).toLocaleDateString()}</p>
                        ${selectedEvent.time ? `<p><i class="fas fa-clock"></i> <strong>Time:</strong> ${selectedEvent.time}</p>` : ''}
                        ${selectedEvent.location ? `<p><i class="fas fa-map-marker-alt"></i> <strong>Location:</strong> ${selectedEvent.location}</p>` : ''}
                        <p><i class="fas fa-users"></i> <strong>Registrations:</strong> ${registrationsCount}${selectedEvent.maxRegistrations ? ` / ${selectedEvent.maxRegistrations}` : ''}</p>
                        <p><i class="fas fa-info-circle"></i> <strong>Status:</strong> 
                            <span class="status-badge status-${selectedEvent.status}">${selectedEvent.status}</span>
                        </p>
                    </div>
                    ${selectedEvent.description ? `<p class="event-description"><i class="fas fa-align-left"></i> <strong>Description:</strong> ${selectedEvent.description}</p>` : ''}
                    ${isFull ? '<p class="event-full"><i class="fas fa-exclamation-triangle"></i> <strong>This event is full!</strong></p>' : ''}
                </div>
            `;
            eventDetailsContainer.style.display = 'block';
        }
    }

    getEventRegistrationsCount(eventId) {
        return this.registrations.filter(reg => reg.eventType === eventId).length;
    }

    handleRegistration() {
        // Validate all required fields
        const requiredFields = document.querySelectorAll('input[required], select[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) {
            this.showNotification('Please fix the errors in the form.', 'error');
            return;
        }

        const formData = new FormData(document.getElementById('registrationForm'));
        const registrationData = {
            id: Date.now().toString(),
            fullName: formData.get('fullName'),
            phoneNumber: formData.get('phoneNumber'),
            universityId: formData.get('universityId'),
            email: formData.get('email'),
            eventType: formData.get('eventType'),
            major: formData.get('major'),
            registrationDate: new Date().toISOString(),
            attendance: 'Not Attended'
        };

        // Check if event is full
        const selectedEvent = this.events.find(event => event.id === registrationData.eventType);
        if (selectedEvent && selectedEvent.maxRegistrations) {
            const currentRegistrations = this.getEventRegistrationsCount(selectedEvent.id);
            if (currentRegistrations >= selectedEvent.maxRegistrations) {
                this.showNotification('Sorry, this event is full!', 'error');
                return;
            }
        }

        // Check for duplicate registration
        const isDuplicate = this.registrations.some(reg => 
            reg.email === registrationData.email && reg.eventType === registrationData.eventType
        );

        if (isDuplicate) {
            this.showNotification('You are already registered for this event!', 'error');
            return;
        }

        // Save registration
        this.registrations.push(registrationData);
        localStorage.setItem('madaarRegistrations', JSON.stringify(this.registrations));

        // Show success message
        this.showNotification('Registration successful! You will receive a confirmation email.', 'success');

        // Reset form
        document.getElementById('registrationForm').reset();
        document.getElementById('eventDetails').style.display = 'none';

        // Update display
        this.displayRegistrationHistory();
        this.loadAvailableEvents();
    }

    displayRegistrationHistory() {
        const historyContainer = document.getElementById('registrationHistory');
        if (!historyContainer) return;

        if (this.registrations.length === 0) {
            historyContainer.innerHTML = `
                <div class="no-registrations">
                    <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <h3>No registrations yet</h3>
                    <p>Your event registrations will appear here once you register for events.</p>
                </div>
            `;
            return;
        }

        // Group registrations by event
        const registrationsByEvent = {};
        this.registrations.forEach(reg => {
            const eventName = this.getEventName(reg.eventType);
            if (!registrationsByEvent[eventName]) {
                registrationsByEvent[eventName] = [];
            }
            registrationsByEvent[eventName].push(reg);
        });

        let historyHTML = '<h3>Your Registration History</h3>';
        
        Object.entries(registrationsByEvent).forEach(([eventName, eventRegs]) => {
            historyHTML += `
                <div class="event-registrations">
                    <h4>${eventName}</h4>
                    <div class="registrations-list">
                        ${eventRegs.map(reg => `
                            <div class="registration-item">
                                <div class="registration-info">
                                    <p><strong>Date:</strong> ${new Date(reg.registrationDate).toLocaleDateString()}</p>
                                    <p><strong>Status:</strong> 
                                        <span class="attendance-status ${reg.attendance === 'Attended' ? 'attended' : 'not-attended'}">
                                            ${reg.attendance}
                                        </span>
                                    </p>
                                </div>
                                <div class="registration-actions">
                                    <button class="btn btn-small" onclick="registrationSystem.cancelRegistration('${reg.id}')">
                                        <i class="fas fa-times"></i> Cancel
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });

        historyContainer.innerHTML = historyHTML;
    }

    getEventName(eventType) {
        const event = this.events.find(e => e.id === eventType);
        return event ? event.name : eventType;
    }

    cancelRegistration(registrationId) {
        if (confirm('Are you sure you want to cancel this registration?')) {
            this.registrations = this.registrations.filter(reg => reg.id !== registrationId);
            localStorage.setItem('madaarRegistrations', JSON.stringify(this.registrations));
            this.displayRegistrationHistory();
            this.showNotification('Registration cancelled successfully!', 'success');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007BFF'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            max-width: 300px;
        `;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation' : 'info'}"></i>
            ${message}
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    // Export function for admin use
    exportRegistrations() {
        const csvContent = this.convertToCSV(this.registrations, [
            'fullName', 'email', 'phoneNumber', 'universityId', 'major', 'eventType', 'registrationDate', 'attendance'
        ]);
        this.downloadCSV(csvContent, 'madaar-registrations.csv');
    }

    convertToCSV(data, fields) {
        const headers = fields.map(field => field.charAt(0).toUpperCase() + field.slice(1));
        const rows = data.map(item => 
            fields.map(field => {
                let value = item[field] || '';
                if (field === 'registrationDate') {
                    value = new Date(value).toLocaleDateString();
                }
                if (field === 'eventType') {
                    value = this.getEventName(value);
                }
                return `"${value}"`;
            }).join(',')
        );

        return [headers.join(','), ...rows].join('\n');
    }

    downloadCSV(content, filename) {
        const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Initialize registration system
let registrationSystem;
document.addEventListener('DOMContentLoaded', function() {
    registrationSystem = new MadaarRegistrationSystem();
});

// Global functions for HTML onclick handlers
function exportRegistrations() {
    if (registrationSystem) {
        registrationSystem.exportRegistrations();
    }
}

// Function to mark attendance (for admin use)
function markAttendance(registrationId, attendanceStatus) {
    const registrations = JSON.parse(localStorage.getItem('madaarRegistrations') || '[]');
    const registration = registrations.find(reg => reg.id === registrationId);
    
    if (registration) {
        registration.attendance = attendanceStatus;
        localStorage.setItem('madaarRegistrations', JSON.stringify(registrations));
        return true;
    }
    return false;
}
