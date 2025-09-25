// Admin Events Management System
class AdminEventManager {
    constructor() {
        this.events = JSON.parse(localStorage.getItem('madaarEvents') || '[]');
        this.registrations = JSON.parse(localStorage.getItem('madaarRegistrations') || '[]');
        this.majors = JSON.parse(localStorage.getItem('madaarMajors') || this.getDefaultMajors());
        this.members = JSON.parse(localStorage.getItem('madaarMembers') || '[]');
        this.content = JSON.parse(localStorage.getItem('madaarContent') || '[]');
        this.users = JSON.parse(localStorage.getItem('madaarUsers') || this.getDefaultUsers());
        this.systemSettings = JSON.parse(localStorage.getItem('madaarSystemSettings') || this.getDefaultSystemSettings());
        this.currentEditingEvent = null;
        this.currentEditingMajor = null;
        this.currentEditingMember = null;
        this.currentEditingContent = null;
        this.currentEditingUser = null;
        this.init();
    }

    getDefaultMajors() {
        return [
            {
                id: '1',
                name: 'Computer Systems Engineering',
                category: 'Computer and Systems Engineering',
                description: 'Computer systems engineering program'
            },
            {
                id: '2',
                name: 'Software Engineering',
                category: 'Computer and Systems Engineering',
                description: 'Software engineering program'
            },
            {
                id: '3',
                name: 'Cyber Security Engineering',
                category: 'Computer and Systems Engineering',
                description: 'Cyber security engineering program'
            },
            {
                id: '4',
                name: 'Data Science and AI',
                category: 'Computer and Systems Engineering',
                description: 'Data science and artificial intelligence program'
            },
            {
                id: '5',
                name: 'Energy Systems Engineering',
                category: 'Engineering & Energy',
                description: 'Energy systems engineering program'
            },
            {
                id: '6',
                name: 'Robotics and Mechatronics Engineering',
                category: 'Engineering & Energy',
                description: 'Robotics and mechatronics engineering program'
            },
            {
                id: '7',
                name: 'Entrepreneurship and Innovation',
                category: 'Business & Entrepreneurship',
                description: 'Entrepreneurship and innovation program'
            },
            {
                id: '8',
                name: 'Digital Marketing',
                category: 'Business & Entrepreneurship',
                description: 'Digital marketing program'
            }
        ];
    }

    init() {
        this.setupEventListeners();
        this.loadStats();
        this.loadEvents();
        this.loadRegistrations();
        this.loadMajors();
        this.loadMembers();
        this.loadContent();
        this.loadUsers();
        this.loadSystemSettings();
        this.setupTabNavigation();
        this.saveDefaultData();
    }

    saveDefaultData() {
        if (this.majors.length === this.getDefaultMajors().length) {
            localStorage.setItem('madaarMajors', JSON.stringify(this.majors));
        }
    }

    setupEventListeners() {
        // Event form submission
        document.getElementById('eventForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEvent();
        });

        // Major form submission
        const majorForm = document.getElementById('majorForm');
        if (majorForm) {
            majorForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveMajor();
            });
        }

        // Member form submission
        const memberForm = document.getElementById('memberForm');
        if (memberForm) {
            memberForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveMember();
            });
        }

        // Content form submission
        const contentForm = document.getElementById('contentForm');
        if (contentForm) {
            contentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveContent();
            });
        }

        // User form submission
        const userForm = document.getElementById('userForm');
        if (userForm) {
            userForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveUser();
            });
        }

        // Search and filter inputs
        document.getElementById('eventSearch').addEventListener('input', () => this.filterEvents());
        document.getElementById('registrationSearch').addEventListener('input', () => this.filterRegistrations());
        document.getElementById('statusFilter').addEventListener('change', () => this.filterEvents());
        document.getElementById('eventFilter').addEventListener('change', () => this.filterRegistrations());
        
        // Major and member search
        const majorSearch = document.getElementById('majorSearch');
        if (majorSearch) {
            majorSearch.addEventListener('input', () => this.filterMajors());
        }
        
        const memberSearch = document.getElementById('memberSearch');
        if (memberSearch) {
            memberSearch.addEventListener('input', () => this.filterMembers());
        }
        
        const memberStatusFilter = document.getElementById('memberStatusFilter');
        if (memberStatusFilter) {
            memberStatusFilter.addEventListener('change', () => this.filterMembers());
        }

        // Content search and filter
        const contentSearch = document.getElementById('contentSearch');
        if (contentSearch) {
            contentSearch.addEventListener('input', () => this.filterContent());
        }
        
        const contentTypeFilter = document.getElementById('contentTypeFilter');
        if (contentTypeFilter) {
            contentTypeFilter.addEventListener('change', () => this.filterContent());
        }

        // User search and filter
        const userSearch = document.getElementById('userSearch');
        if (userSearch) {
            userSearch.addEventListener('input', () => this.filterUsers());
        }
        
        const userRoleFilter = document.getElementById('userRoleFilter');
        if (userRoleFilter) {
            userRoleFilter.addEventListener('change', () => this.filterUsers());
        }
        
        const userStatusFilter = document.getElementById('userStatusFilter');
        if (userStatusFilter) {
            userStatusFilter.addEventListener('change', () => this.filterUsers());
        }
    }

    setupTabNavigation() {
        const tabs = document.querySelectorAll('.admin-tab');
        const tabContents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.getAttribute('data-tab');
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Update active content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${targetTab}-tab`) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }

    // Event Management Functions
    openAddEventModal() {
        this.currentEditingEvent = null;
        document.getElementById('modalTitle').textContent = 'Add New Event';
        document.getElementById('eventForm').reset();
        document.getElementById('eventModal').style.display = 'block';
    }

    openEditEventModal(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (event) {
            this.currentEditingEvent = event;
            document.getElementById('modalTitle').textContent = 'Edit Event';
            document.getElementById('eventName').value = event.name;
            document.getElementById('eventDate').value = event.date;
            document.getElementById('eventTime').value = event.time || '';
            document.getElementById('eventStatus').value = event.status;
            document.getElementById('eventDescription').value = event.description || '';
            document.getElementById('maxRegistrations').value = event.maxRegistrations || '';
            document.getElementById('eventLocation').value = event.location || '';
            document.getElementById('eventModal').style.display = 'block';
        }
    }

    closeEventModal() {
        document.getElementById('eventModal').style.display = 'none';
        this.currentEditingEvent = null;
        document.getElementById('eventForm').reset();
    }

    saveEvent() {
        const formData = new FormData(document.getElementById('eventForm'));
        const eventData = {
            name: formData.get('eventName'),
            date: formData.get('eventDate'),
            time: formData.get('eventTime'),
            status: formData.get('eventStatus'),
            description: formData.get('eventDescription'),
            maxRegistrations: parseInt(formData.get('maxRegistrations')) || null,
            location: formData.get('eventLocation'),
            createdAt: new Date().toISOString()
        };

        if (this.currentEditingEvent) {
            // Update existing event
            const index = this.events.findIndex(e => e.id === this.currentEditingEvent.id);
            if (index !== -1) {
                eventData.id = this.currentEditingEvent.id;
                eventData.createdAt = this.currentEditingEvent.createdAt;
                this.events[index] = eventData;
            }
        } else {
            // Add new event
            eventData.id = Date.now().toString();
            this.events.push(eventData);
        }

        localStorage.setItem('madaarEvents', JSON.stringify(this.events));
        this.closeEventModal();
        this.loadEvents();
        this.loadStats();
        this.showNotification('Event saved successfully!', 'success');
    }

    deleteEvent(eventId) {
        if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
            this.events = this.events.filter(e => e.id !== eventId);
            localStorage.setItem('madaarEvents', JSON.stringify(this.events));
            this.loadEvents();
            this.loadStats();
            this.showNotification('Event deleted successfully!', 'success');
        }
    }

    changeEventStatus(eventId, newStatus) {
        const event = this.events.find(e => e.id === eventId);
        if (event) {
            event.status = newStatus;
            localStorage.setItem('madaarEvents', JSON.stringify(this.events));
            this.loadEvents();
            this.loadStats();
            this.showNotification(`Event status changed to ${newStatus}!`, 'success');
        }
    }

    loadEvents() {
        const tbody = document.getElementById('eventsTableBody');
        if (!tbody) return;
        
        if (this.events.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-calendar-plus" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
                        <p>No events found. Click "Add New Event" to create your first event.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = this.events.map(event => `
            <tr>
                <td><strong>${event.name}</strong></td>
                <td>${new Date(event.date).toLocaleDateString()} ${event.time ? `at ${event.time}` : ''}</td>
                <td>
                    <span class="status-badge status-${event.status}">${event.status}</span>
                </td>
                <td>${this.getEventRegistrationsCount(event.id)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditEventModal('${event.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn status" onclick="adminManager.openStatusModal('${event.id}')">
                            <i class="fas fa-exchange-alt"></i> Status
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteEvent('${event.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    openStatusModal(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (event) {
            const statuses = ['upcoming', 'ongoing', 'completed', 'cancelled'];
            const currentStatus = event.status;
            
            const statusOptions = statuses.map(status => 
                `<option value="${status}" ${status === currentStatus ? 'selected' : ''}>${status.charAt(0).toUpperCase() + status.slice(1)}</option>`
            ).join('');

            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.style.display = 'block';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Change Event Status</h2>
                        <span class="close" onclick="this.parentElement.parentElement.parentElement.remove()">&times;</span>
                    </div>
                    <div class="form-group">
                        <label for="newStatus">New Status</label>
                        <select id="newStatus" class="form-control">
                            ${statusOptions}
                        </select>
                    </div>
                    <div class="modal-actions">
                        <button class="admin-btn warning" onclick="this.parentElement.parentElement.parentElement.remove()">Cancel</button>
                        <button class="admin-btn primary" onclick="adminManager.changeEventStatus('${eventId}', document.getElementById('newStatus').value); this.parentElement.parentElement.parentElement.remove();">Update Status</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
    }

    // Major Management Functions
    openAddMajorModal() {
        this.currentEditingMajor = null;
        document.getElementById('majorModalTitle').textContent = 'Add New Major';
        document.getElementById('majorForm').reset();
        document.getElementById('majorModal').style.display = 'block';
    }

    openEditMajorModal(majorId) {
        const major = this.majors.find(m => m.id === majorId);
        if (major) {
            this.currentEditingMajor = major;
            document.getElementById('majorModalTitle').textContent = 'Edit Major';
            document.getElementById('majorName').value = major.name;
            document.getElementById('majorCategory').value = major.category;
            document.getElementById('majorDescription').value = major.description || '';
            document.getElementById('majorModal').style.display = 'block';
        }
    }

    closeMajorModal() {
        document.getElementById('majorModal').style.display = 'none';
        this.currentEditingMajor = null;
        document.getElementById('majorForm').reset();
    }

    saveMajor() {
        const formData = new FormData(document.getElementById('majorForm'));
        const majorData = {
            name: formData.get('majorName'),
            category: formData.get('majorCategory'),
            description: formData.get('majorDescription'),
            createdAt: new Date().toISOString()
        };

        if (this.currentEditingMajor) {
            // Update existing major
            const index = this.majors.findIndex(m => m.id === this.currentEditingMajor.id);
            if (index !== -1) {
                majorData.id = this.currentEditingMajor.id;
                majorData.createdAt = this.currentEditingMajor.createdAt;
                this.majors[index] = majorData;
            }
        } else {
            // Add new major
            majorData.id = Date.now().toString();
            this.majors.push(majorData);
        }

        localStorage.setItem('madaarMajors', JSON.stringify(this.majors));
        this.closeMajorModal();
        this.loadMajors();
        this.showNotification('Major saved successfully!', 'success');
    }

    deleteMajor(majorId) {
        if (confirm('Are you sure you want to delete this major? This action cannot be undone.')) {
            this.majors = this.majors.filter(m => m.id !== majorId);
            localStorage.setItem('madaarMajors', JSON.stringify(this.majors));
            this.loadMajors();
            this.showNotification('Major deleted successfully!', 'success');
        }
    }

    loadMajors() {
        const tbody = document.getElementById('majorsTableBody');
        if (!tbody) return;
        
        if (this.majors.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-graduation-cap" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
                        <p>No majors found. Click "Add New Major" to create your first major.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = this.majors.map(major => `
            <tr>
                <td><strong>${major.name}</strong></td>
                <td>${major.category}</td>
                <td>${major.description || 'No description'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditMajorModal('${major.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteMajor('${major.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    filterMajors() {
        const searchTerm = document.getElementById('majorSearch').value.toLowerCase();
        const filteredMajors = this.majors.filter(major => 
            major.name.toLowerCase().includes(searchTerm) || 
            major.category.toLowerCase().includes(searchTerm) ||
            (major.description && major.description.toLowerCase().includes(searchTerm))
        );
        this.displayFilteredMajors(filteredMajors);
    }

    displayFilteredMajors(filteredMajors) {
        const tbody = document.getElementById('majorsTableBody');
        if (!tbody) return;
        
        if (filteredMajors.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; padding: 2rem;">
                        <p>No majors match your search criteria.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filteredMajors.map(major => `
            <tr>
                <td><strong>${major.name}</strong></td>
                <td>${major.category}</td>
                <td>${major.description || 'No description'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditMajorModal('${major.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteMajor('${major.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Member Management Functions
    openAddMemberModal() {
        this.currentEditingMember = null;
        document.getElementById('memberModalTitle').textContent = 'Add New Member';
        document.getElementById('memberForm').reset();
        document.getElementById('memberJoinDate').value = new Date().toISOString().split('T')[0];
        this.populateMajorOptions();
        document.getElementById('memberModal').style.display = 'block';
    }

    openEditMemberModal(memberId) {
        const member = this.members.find(m => m.id === memberId);
        if (member) {
            this.currentEditingMember = member;
            document.getElementById('memberModalTitle').textContent = 'Edit Member';
            document.getElementById('memberFullName').value = member.fullName;
            document.getElementById('memberUniversityId').value = member.universityId;
            document.getElementById('memberEmail').value = member.email;
            document.getElementById('memberMajor').value = member.major;
            document.getElementById('memberStatus').value = member.status;
            document.getElementById('memberJoinDate').value = member.joinDate || new Date().toISOString().split('T')[0];
            this.populateMajorOptions();
            document.getElementById('memberModal').style.display = 'block';
        }
    }

    closeMemberModal() {
        document.getElementById('memberModal').style.display = 'none';
        this.currentEditingMember = null;
        document.getElementById('memberForm').reset();
    }

    populateMajorOptions() {
        const majorSelect = document.getElementById('memberMajor');
        if (!majorSelect) return;
        
        majorSelect.innerHTML = '<option value="">Select Major</option>';
        this.majors.forEach(major => {
            const option = document.createElement('option');
            option.value = major.name;
            option.textContent = major.name;
            majorSelect.appendChild(option);
        });
    }

    saveMember() {
        const formData = new FormData(document.getElementById('memberForm'));
        const memberData = {
            fullName: formData.get('memberFullName'),
            universityId: formData.get('memberUniversityId'),
            email: formData.get('memberEmail'),
            major: formData.get('memberMajor'),
            status: formData.get('memberStatus'),
            joinDate: formData.get('memberJoinDate') || new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString()
        };

        if (this.currentEditingMember) {
            // Update existing member
            const index = this.members.findIndex(m => m.id === this.currentEditingMember.id);
            if (index !== -1) {
                memberData.id = this.currentEditingMember.id;
                memberData.createdAt = this.currentEditingMember.createdAt;
                this.members[index] = memberData;
            }
        } else {
            // Add new member
            memberData.id = Date.now().toString();
            this.members.push(memberData);
        }

        localStorage.setItem('madaarMembers', JSON.stringify(this.members));
        this.closeMemberModal();
        this.loadMembers();
        this.loadStats();
        this.showNotification('Member saved successfully!', 'success');
    }

    deleteMember(memberId) {
        if (confirm('Are you sure you want to delete this member? This action cannot be undone.')) {
            this.members = this.members.filter(m => m.id !== memberId);
            localStorage.setItem('madaarMembers', JSON.stringify(this.members));
            this.loadMembers();
            this.loadStats();
            this.showNotification('Member deleted successfully!', 'success');
        }
    }

    loadMembers() {
        const tbody = document.getElementById('membersTableBody');
        if (!tbody) return;
        
        if (this.members.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-users" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
                        <p>No members found. Click "Add New Member" to create your first member.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = this.members.map(member => `
            <tr>
                <td><strong>${member.fullName}</strong></td>
                <td>${member.universityId}</td>
                <td>${member.major}</td>
                <td>
                    <span class="status-badge status-${member.status}">${member.status}</span>
                </td>
                <td>${new Date(member.joinDate).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditMemberModal('${member.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteMember('${member.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    filterMembers() {
        const searchTerm = document.getElementById('memberSearch').value.toLowerCase();
        const statusFilter = document.getElementById('memberStatusFilter').value;
        
        const filteredMembers = this.members.filter(member => {
            const matchesSearch = member.fullName.toLowerCase().includes(searchTerm) || 
                                member.universityId.toLowerCase().includes(searchTerm) ||
                                member.email.toLowerCase().includes(searchTerm) ||
                                member.major.toLowerCase().includes(searchTerm);
            const matchesStatus = !statusFilter || member.status === statusFilter;
            return matchesSearch && matchesStatus;
        });

        this.displayFilteredMembers(filteredMembers);
    }

    displayFilteredMembers(filteredMembers) {
        const tbody = document.getElementById('membersTableBody');
        if (!tbody) return;
        
        if (filteredMembers.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem;">
                        <p>No members match your search criteria.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filteredMembers.map(member => `
            <tr>
                <td><strong>${member.fullName}</strong></td>
                <td>${member.universityId}</td>
                <td>${member.major}</td>
                <td>
                    <span class="status-badge status-${member.status}">${member.status}</span>
                </td>
                <td>${new Date(member.joinDate).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditMemberModal('${member.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteMember('${member.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Registration Management Functions
    loadRegistrations() {
        const tbody = document.getElementById('registrationsTableBody');
        const eventFilter = document.getElementById('eventFilter');
        
        if (!tbody) return;
        
        // Update event filter options
        if (eventFilter) {
            const eventOptions = ['<option value="">All Events</option>'];
            this.events.forEach(event => {
                eventOptions.push(`<option value="${event.id}">${event.name}</option>`);
            });
            eventFilter.innerHTML = eventOptions.join('');
        }

        if (this.registrations.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-users" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
                        <p>No registrations found.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = this.registrations.map(reg => `
            <tr>
                <td><strong>${reg.fullName}</strong></td>
                <td>${reg.email}</td>
                <td>${this.getEventName(reg.eventType)}</td>
                <td>${new Date(reg.registrationDate).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn delete" onclick="adminManager.deleteRegistration('${reg.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    deleteRegistration(registrationId) {
        if (confirm('Are you sure you want to delete this registration?')) {
            this.registrations = this.registrations.filter(r => r.id !== registrationId);
            localStorage.setItem('madaarRegistrations', JSON.stringify(this.registrations));
            this.loadRegistrations();
            this.loadStats();
            this.showNotification('Registration deleted successfully!', 'success');
        }
    }

    // Utility Functions
    getEventRegistrationsCount(eventId) {
        return this.registrations.filter(r => r.eventType === eventId).length;
    }

    getEventName(eventType) {
        const event = this.events.find(e => e.id === eventType);
        return event ? event.name : eventType;
    }

    // Filtering Functions
    filterEvents() {
        const searchTerm = document.getElementById('eventSearch').value.toLowerCase();
        const statusFilter = document.getElementById('statusFilter').value;
        
        const filteredEvents = this.events.filter(event => {
            const matchesSearch = event.name.toLowerCase().includes(searchTerm) || 
                                event.description?.toLowerCase().includes(searchTerm);
            const matchesStatus = !statusFilter || event.status === statusFilter;
            return matchesSearch && matchesStatus;
        });

        this.displayFilteredEvents(filteredEvents);
    }

    displayFilteredEvents(filteredEvents) {
        const tbody = document.getElementById('eventsTableBody');
        if (!tbody) return;
        
        if (filteredEvents.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <p>No events match your search criteria.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filteredEvents.map(event => `
            <tr>
                <td><strong>${event.name}</strong></td>
                <td>${new Date(event.date).toLocaleDateString()} ${event.time ? `at ${event.time}` : ''}</td>
                <td>
                    <span class="status-badge status-${event.status}">${event.status}</span>
                </td>
                <td>${this.getEventRegistrationsCount(event.id)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditEventModal('${event.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn status" onclick="adminManager.openStatusModal('${event.id}')">
                            <i class="fas fa-exchange-alt"></i> Status
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteEvent('${event.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    filterRegistrations() {
        const searchTerm = document.getElementById('registrationSearch').value.toLowerCase();
        const eventFilter = document.getElementById('eventFilter').value;
        
        const filteredRegistrations = this.registrations.filter(reg => {
            const matchesSearch = reg.fullName.toLowerCase().includes(searchTerm) || 
                                reg.email.toLowerCase().includes(searchTerm);
            const matchesEvent = !eventFilter || reg.eventType === eventFilter;
            return matchesSearch && matchesEvent;
        });

        this.displayFilteredRegistrations(filteredRegistrations);
    }

    displayFilteredRegistrations(filteredRegistrations) {
        const tbody = document.getElementById('registrationsTableBody');
        if (!tbody) return;
        
        if (filteredRegistrations.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <p>No registrations match your search criteria.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filteredRegistrations.map(reg => `
            <tr>
                <td><strong>${reg.fullName}</strong></td>
                <td>${reg.email}</td>
                <td>${this.getEventName(reg.eventType)}</td>
                <td>${new Date(reg.registrationDate).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn delete" onclick="adminManager.deleteRegistration('${reg.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Statistics and Analytics
    loadStats() {
        const totalEvents = this.events.length;
        const totalRegistrations = this.registrations.length;
        const activeEvents = this.events.filter(e => e.status === 'upcoming' || e.status === 'ongoing').length;
        const completedEvents = this.events.filter(e => e.status === 'completed').length;
        const totalMembers = this.members.length;
        const totalMajors = this.majors.length;

        // Update basic stats
        const totalEventsEl = document.getElementById('totalEvents');
        const totalRegistrationsEl = document.getElementById('totalRegistrations');
        const activeEventsEl = document.getElementById('activeEvents');
        const completedEventsEl = document.getElementById('completedEvents');
        
        if (totalEventsEl) totalEventsEl.textContent = totalEvents;
        if (totalRegistrationsEl) totalRegistrationsEl.textContent = totalRegistrations;
        if (activeEventsEl) activeEventsEl.textContent = activeEvents;
        if (completedEventsEl) completedEventsEl.textContent = completedEvents;

        // Analytics stats
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        const monthlyRegistrations = this.registrations.filter(r => {
            const regDate = new Date(r.registrationDate);
            return regDate.getMonth() === currentMonth && regDate.getFullYear() === currentYear;
        }).length;

        const eventPopularity = this.getEventPopularity();
        const popularEvent = eventPopularity.length > 0 ? eventPopularity[0].name : '-';
        const conversionRate = totalEvents > 0 ? Math.round((totalRegistrations / totalEvents) * 100) : 0;
        const avgRegistrations = totalEvents > 0 ? Math.round(totalRegistrations / totalEvents) : 0;

        const monthlyRegistrationsEl = document.getElementById('monthlyRegistrations');
        const popularEventEl = document.getElementById('popularEvent');
        const conversionRateEl = document.getElementById('conversionRate');
        const avgRegistrationsEl = document.getElementById('avgRegistrations');
        
        if (monthlyRegistrationsEl) monthlyRegistrationsEl.textContent = monthlyRegistrations;
        if (popularEventEl) popularEventEl.textContent = popularEvent;
        if (conversionRateEl) conversionRateEl.textContent = `${conversionRate}%`;
        if (avgRegistrationsEl) avgRegistrationsEl.textContent = avgRegistrations;
    }

    getEventPopularity() {
        const eventCounts = {};
        this.registrations.forEach(reg => {
            eventCounts[reg.eventType] = (eventCounts[reg.eventType] || 0) + 1;
        });

        return Object.entries(eventCounts)
            .map(([eventId, count]) => ({
                id: eventId,
                name: this.getEventName(eventId),
                count: count
            }))
            .sort((a, b) => b.count - a.count);
    }

    // Content Management Functions
    openAddContentModal() {
        this.currentEditingContent = null;
        document.getElementById('contentModalTitle').textContent = 'Add New Content';
        document.getElementById('contentForm').reset();
        document.getElementById('contentModal').style.display = 'block';
    }

    openEditContentModal(contentId) {
        const content = this.content.find(c => c.id === contentId);
        if (content) {
            this.currentEditingContent = content;
            document.getElementById('contentModalTitle').textContent = 'Edit Content';
            document.getElementById('contentTitle').value = content.title;
            document.getElementById('contentType').value = content.type;
            document.getElementById('contentBody').value = content.body;
            document.getElementById('contentStatus').value = content.status;
            document.getElementById('contentPriority').value = content.priority;
            document.getElementById('contentModal').style.display = 'block';
        }
    }

    closeContentModal() {
        document.getElementById('contentModal').style.display = 'none';
        this.currentEditingContent = null;
        document.getElementById('contentForm').reset();
    }

    saveContent() {
        const formData = new FormData(document.getElementById('contentForm'));
        const contentData = {
            title: formData.get('contentTitle'),
            type: formData.get('contentType'),
            body: formData.get('contentBody'),
            status: formData.get('contentStatus'),
            priority: formData.get('contentPriority'),
            lastModified: new Date().toISOString()
        };

        if (this.currentEditingContent) {
            const index = this.content.findIndex(c => c.id === this.currentEditingContent.id);
            if (index !== -1) {
                contentData.id = this.currentEditingContent.id;
                contentData.createdAt = this.currentEditingContent.createdAt;
                this.content[index] = contentData;
            }
        } else {
            contentData.id = Date.now().toString();
            contentData.createdAt = new Date().toISOString();
            this.content.push(contentData);
        }

        localStorage.setItem('madaarContent', JSON.stringify(this.content));
        this.closeContentModal();
        this.loadContent();
        this.showNotification('Content saved successfully!', 'success');
    }

    deleteContent(contentId) {
        if (confirm('Are you sure you want to delete this content?')) {
            this.content = this.content.filter(c => c.id !== contentId);
            localStorage.setItem('madaarContent', JSON.stringify(this.content));
            this.loadContent();
            this.showNotification('Content deleted successfully!', 'success');
        }
    }

    loadContent() {
        const tbody = document.getElementById('contentTableBody');
        if (!tbody) return;
        
        if (this.content.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-file-alt" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
                        <p>No content found. Click "Add New Content" to create your first content.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = this.content.map(content => `
            <tr>
                <td><strong>${content.title}</strong></td>
                <td>${content.type}</td>
                <td>
                    <span class="status-badge status-${content.status}">${content.status}</span>
                </td>
                <td>${new Date(content.lastModified).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditContentModal('${content.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteContent('${content.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    filterContent() {
        const searchTerm = document.getElementById('contentSearch').value.toLowerCase();
        const typeFilter = document.getElementById('contentTypeFilter').value;
        
        const filteredContent = this.content.filter(content => {
            const matchesSearch = content.title.toLowerCase().includes(searchTerm) || 
                                content.body.toLowerCase().includes(searchTerm);
            const matchesType = !typeFilter || content.type === typeFilter;
            return matchesSearch && matchesType;
        });

        this.displayFilteredContent(filteredContent);
    }

    displayFilteredContent(filteredContent) {
        const tbody = document.getElementById('contentTableBody');
        if (!tbody) return;
        
        if (filteredContent.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        <p>No content matches your search criteria.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filteredContent.map(content => `
            <tr>
                <td><strong>${content.title}</strong></td>
                <td>${content.type}</td>
                <td>
                    <span class="status-badge status-${content.status}">${content.status}</span>
                </td>
                <td>${new Date(content.lastModified).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditContentModal('${content.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteContent('${content.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // User Management Functions
    openAddUserModal() {
        this.currentEditingUser = null;
        document.getElementById('userModalTitle').textContent = 'Add New User';
        document.getElementById('userForm').reset();
        document.getElementById('userModal').style.display = 'block';
    }

    openEditUserModal(userId) {
        const user = this.users.find(u => u.id === userId);
        if (user) {
            this.currentEditingUser = user;
            document.getElementById('userModalTitle').textContent = 'Edit User';
            document.getElementById('username').value = user.username;
            document.getElementById('userEmail').value = user.email;
            document.getElementById('userRole').value = user.role;
            document.getElementById('userStatus').value = user.status;
            document.getElementById('userModal').style.display = 'block';
        }
    }

    closeUserModal() {
        document.getElementById('userModal').style.display = 'none';
        this.currentEditingUser = null;
        document.getElementById('userForm').reset();
    }

    saveUser() {
        const formData = new FormData(document.getElementById('userForm'));
        const userData = {
            username: formData.get('username'),
            email: formData.get('userEmail'),
            password: formData.get('userPassword'),
            role: formData.get('userRole'),
            status: formData.get('userStatus'),
            permissions: Array.from(document.getElementById('userPermissions').selectedOptions).map(option => option.value),
            lastLogin: null,
            createdAt: new Date().toISOString()
        };

        if (this.currentEditingUser) {
            const index = this.users.findIndex(u => u.id === this.currentEditingUser.id);
            if (index !== -1) {
                userData.id = this.currentEditingUser.id;
                userData.createdAt = this.currentEditingUser.createdAt;
                userData.lastLogin = this.currentEditingUser.lastLogin;
                if (!userData.password) {
                    userData.password = this.currentEditingUser.password;
                }
                this.users[index] = userData;
            }
        } else {
            userData.id = Date.now().toString();
            this.users.push(userData);
        }

        localStorage.setItem('madaarUsers', JSON.stringify(this.users));
        this.closeUserModal();
        this.loadUsers();
        this.showNotification('User saved successfully!', 'success');
    }

    deleteUser(userId) {
        if (confirm('Are you sure you want to delete this user?')) {
            this.users = this.users.filter(u => u.id !== userId);
            localStorage.setItem('madaarUsers', JSON.stringify(this.users));
            this.loadUsers();
            this.showNotification('User deleted successfully!', 'success');
        }
    }

    loadUsers() {
        const tbody = document.getElementById('usersTableBody');
        if (!tbody) return;
        
        if (this.users.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-users" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
                        <p>No users found. Click "Add New User" to create your first user.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = this.users.map(user => `
            <tr>
                <td><strong>${user.username}</strong></td>
                <td>${user.email}</td>
                <td><span class="role-${user.role}">${user.role}</span></td>
                <td>
                    <span class="status-badge status-${user.status}">${user.status}</span>
                </td>
                <td>${user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditUserModal('${user.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteUser('${user.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    filterUsers() {
        const searchTerm = document.getElementById('userSearch').value.toLowerCase();
        const roleFilter = document.getElementById('userRoleFilter').value;
        const statusFilter = document.getElementById('userStatusFilter').value;
        
        const filteredUsers = this.users.filter(user => {
            const matchesSearch = user.username.toLowerCase().includes(searchTerm) || 
                                user.email.toLowerCase().includes(searchTerm);
            const matchesRole = !roleFilter || user.role === roleFilter;
            const matchesStatus = !statusFilter || user.status === statusFilter;
            return matchesSearch && matchesRole && matchesStatus;
        });

        this.displayFilteredUsers(filteredUsers);
    }

    displayFilteredUsers(filteredUsers) {
        const tbody = document.getElementById('usersTableBody');
        if (!tbody) return;
        
        if (filteredUsers.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem;">
                        <p>No users match your search criteria.</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filteredUsers.map(user => `
            <tr>
                <td><strong>${user.username}</strong></td>
                <td>${user.email}</td>
                <td><span class="role-${user.role}">${user.role}</span></td>
                <td>
                    <span class="status-badge status-${user.status}">${user.status}</span>
                </td>
                <td>${user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="adminManager.openEditUserModal('${user.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="action-btn delete" onclick="adminManager.deleteUser('${user.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // System Management Functions
    loadSystemSettings() {
        // Load settings into form fields
        document.getElementById('siteName').value = this.systemSettings.siteName || 'Madaar Club';
        document.getElementById('siteDescription').value = this.systemSettings.siteDescription || 'Professional development and networking platform';
        document.getElementById('maintenanceMode').value = this.systemSettings.maintenanceMode || 'false';
        document.getElementById('smtpHost').value = this.systemSettings.smtpHost || '';
        document.getElementById('smtpPort').value = this.systemSettings.smtpPort || '587';
        document.getElementById('smtpUser').value = this.systemSettings.smtpUser || '';
        document.getElementById('smtpPass').value = this.systemSettings.smtpPass || '';
        document.getElementById('autoBackup').value = this.systemSettings.autoBackup || 'weekly';
        document.getElementById('backupRetention').value = this.systemSettings.backupRetention || '30';
        document.getElementById('sessionTimeout').value = this.systemSettings.sessionTimeout || '30';
        document.getElementById('maxLoginAttempts').value = this.systemSettings.maxLoginAttempts || '5';
        document.getElementById('enableTwoFactor').value = this.systemSettings.enableTwoFactor || 'false';
    }

    saveSystemSettings() {
        const settings = {
            siteName: document.getElementById('siteName').value,
            siteDescription: document.getElementById('siteDescription').value,
            maintenanceMode: document.getElementById('maintenanceMode').value,
            smtpHost: document.getElementById('smtpHost').value,
            smtpPort: document.getElementById('smtpPort').value,
            smtpUser: document.getElementById('smtpUser').value,
            smtpPass: document.getElementById('smtpPass').value,
            autoBackup: document.getElementById('autoBackup').value,
            backupRetention: document.getElementById('backupRetention').value,
            sessionTimeout: document.getElementById('sessionTimeout').value,
            maxLoginAttempts: document.getElementById('maxLoginAttempts').value,
            enableTwoFactor: document.getElementById('enableTwoFactor').value,
            lastModified: new Date().toISOString()
        };

        this.systemSettings = { ...this.systemSettings, ...settings };
        localStorage.setItem('madaarSystemSettings', JSON.stringify(this.systemSettings));
        this.showNotification('System settings saved successfully!', 'success');
    }

    createBackup() {
        const backupData = {
            timestamp: new Date().toISOString(),
            events: this.events,
            registrations: this.registrations,
            majors: this.majors,
            members: this.members,
            content: this.content,
            users: this.users,
            systemSettings: this.systemSettings
        };

        const backupContent = JSON.stringify(backupData, null, 2);
        const blob = new Blob([backupContent], { type: 'application/json' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `madaar-backup-${new Date().toISOString().split('T')[0]}.json`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showNotification('Backup created successfully!', 'success');
    }

    resetSystem() {
        if (confirm('Are you sure you want to reset the entire system? This will delete all data and cannot be undone!')) {
            if (confirm('This is your final warning. All data will be permanently deleted. Continue?')) {
                localStorage.clear();
                location.reload();
            }
        }
    }

    // Bulk Actions Functions
    bulkUserActions() {
        const modal = document.getElementById('bulkActionsModal');
        const selectionDiv = document.getElementById('bulkUserSelection');
        
        // Populate user selection
        selectionDiv.innerHTML = this.users.map(user => `
            <div class="bulk-user-item">
                <input type="checkbox" id="user_${user.id}" value="${user.id}">
                <label for="user_${user.id}">${user.username} (${user.email})</label>
            </div>
        `).join('');

        // Show role change field when needed
        document.getElementById('bulkAction').addEventListener('change', function() {
            const roleChangeDiv = document.getElementById('bulkRoleChange');
            if (this.value === 'changeRole') {
                roleChangeDiv.style.display = 'block';
            } else {
                roleChangeDiv.style.display = 'none';
            }
        });

        modal.style.display = 'block';
    }

    closeBulkActionsModal() {
        document.getElementById('bulkActionsModal').style.display = 'none';
    }

    executeBulkAction() {
        const selectedUsers = Array.from(document.querySelectorAll('#bulkUserSelection input[type="checkbox"]:checked'))
            .map(checkbox => checkbox.value);
        
        const action = document.getElementById('bulkAction').value;
        
        if (selectedUsers.length === 0) {
            this.showNotification('Please select at least one user.', 'error');
            return;
        }

        selectedUsers.forEach(userId => {
            const userIndex = this.users.findIndex(u => u.id === userId);
            if (userIndex !== -1) {
                switch (action) {
                    case 'activate':
                        this.users[userIndex].status = 'active';
                        break;
                    case 'deactivate':
                        this.users[userIndex].status = 'inactive';
                        break;
                    case 'suspend':
                        this.users[userIndex].status = 'suspended';
                        break;
                    case 'delete':
                        this.users = this.users.filter(u => u.id !== userId);
                        break;
                    case 'changeRole':
                        const newRole = document.getElementById('newRole').value;
                        this.users[userIndex].role = newRole;
                        break;
                }
            }
        });

        localStorage.setItem('madaarUsers', JSON.stringify(this.users));
        this.loadUsers();
        this.closeBulkActionsModal();
        this.showNotification(`Bulk action '${action}' completed successfully!`, 'success');
    }

    // Utility Functions
    getDefaultUsers() {
        return [
            {
                id: '1',
                username: 'admin',
                email: 'admin@madaar.com',
                password: 'admin123',
                role: 'admin',
                status: 'active',
                permissions: ['read', 'write', 'delete', 'admin'],
                lastLogin: new Date().toISOString(),
                createdAt: new Date().toISOString()
            }
        ];
    }

    getDefaultSystemSettings() {
        return {
            siteName: 'Madaar Club',
            siteDescription: 'Professional development and networking platform',
            maintenanceMode: 'false',
            smtpHost: '',
            smtpPort: '587',
            smtpUser: '',
            smtpPass: '',
            autoBackup: 'weekly',
            backupRetention: '30',
            sessionTimeout: '30',
            maxLoginAttempts: '5',
            enableTwoFactor: 'false',
            lastModified: new Date().toISOString()
        };
    }

    initializeSystemData() {
        // Initialize content if empty
        if (this.content.length === 0) {
            const sampleContent = [
                {
                    id: '1',
                    title: 'Welcome to Madaar Club',
                    type: 'page',
                    body: 'Welcome to our professional development platform.',
                    status: 'published',
                    priority: 'high',
                    createdAt: new Date().toISOString(),
                    lastModified: new Date().toISOString()
                }
            ];
            this.content = sampleContent;
            localStorage.setItem('madaarContent', JSON.stringify(sampleContent));
        }

        // Initialize users if empty
        if (this.users.length === 0) {
            this.users = this.getDefaultUsers();
            localStorage.setItem('madaarUsers', JSON.stringify(this.users));
        }

        // Initialize system settings if empty
        if (Object.keys(this.systemSettings).length === 0) {
            this.systemSettings = this.getDefaultSystemSettings();
            localStorage.setItem('madaarSystemSettings', JSON.stringify(this.systemSettings));
        }

        this.loadContent();
        this.loadUsers();
        this.loadSystemSettings();
    }

    // Export Functions
    exportEvents() {
        const csvContent = this.convertToCSV(this.events, [
            'name', 'date', 'time', 'status', 'description', 'maxRegistrations', 'location'
        ]);
        this.downloadCSV(csvContent, 'madaar-events.csv');
    }

    exportRegistrations() {
        const csvContent = this.convertToCSV(this.registrations, [
            'fullName', 'email', 'eventType', 'registrationDate'
        ]);
        this.downloadCSV(csvContent, 'madaar-registrations.csv');
    }

    exportMajors() {
        const csvContent = this.convertToCSV(this.majors, [
            'name', 'category', 'description'
        ]);
        this.downloadCSV(csvContent, 'madaar-majors.csv');
    }

    exportMembers() {
        const csvContent = this.convertToCSV(this.members, [
            'fullName', 'universityId', 'email', 'major', 'status', 'joinDate'
        ]);
        this.downloadCSV(csvContent, 'madaar-members.csv');
    }

    exportContent() {
        const csvContent = this.convertToCSV(this.content, [
            'title', 'type', 'status', 'priority', 'createdAt', 'lastModified'
        ]);
        this.downloadCSV(csvContent, 'madaar-content.csv');
    }

    exportUsers() {
        const csvContent = this.convertToCSV(this.users, [
            'username', 'email', 'role', 'status', 'createdAt', 'lastLogin'
        ]);
        this.downloadCSV(csvContent, 'madaar-users.csv');
    }

    exportSystemData() {
        const allData = {
            events: this.events,
            registrations: this.registrations,
            majors: this.majors,
            members: this.members,
            content: this.content,
            users: this.users,
            systemSettings: this.systemSettings,
            exportDate: new Date().toISOString()
        };

        const jsonContent = JSON.stringify(allData, null, 2);
        const blob = new Blob([jsonContent], { type: 'application/json' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `madaar-complete-data-${new Date().toISOString().split('T')[0]}.json`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showNotification('Complete system data exported successfully!', 'success');
    }

    convertToCSV(data, fields) {
        const headers = fields.map(field => field.charAt(0).toUpperCase() + field.slice(1));
        const rows = data.map(item => 
            fields.map(field => {
                let value = item[field] || '';
                if (field === 'date' || field === 'registrationDate' || field === 'joinDate') {
                    value = new Date(value).toLocaleDateString();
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

    // Utility Functions
    clearOldRegistrations() {
        if (confirm('This will delete all registrations older than 6 months. Continue?')) {
            const sixMonthsAgo = new Date();
            sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
            
            this.registrations = this.registrations.filter(reg => 
                new Date(reg.registrationDate) > sixMonthsAgo
            );
            
            localStorage.setItem('madaarRegistrations', JSON.stringify(this.registrations));
            this.loadRegistrations();
            this.loadStats();
            this.showNotification('Old registrations cleared successfully!', 'success');
        }
    }

    generateReport() {
        const report = {
            generatedAt: new Date().toISOString(),
            totalEvents: this.events.length,
            totalRegistrations: this.registrations.length,
            totalMembers: this.members.length,
            totalMajors: this.majors.length,
            eventsByStatus: this.getEventsByStatus(),
            topEvents: this.getEventPopularity().slice(0, 5),
            monthlyTrend: this.getMonthlyTrend()
        };

        const reportContent = JSON.stringify(report, null, 2);
        const blob = new Blob([reportContent], { type: 'application/json' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `madaar-report-${new Date().toISOString().split('T')[0]}.json`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    getEventsByStatus() {
        const statusCounts = {};
        this.events.forEach(event => {
            statusCounts[event.status] = (statusCounts[event.status] || 0) + 1;
        });
        return statusCounts;
    }

    getMonthlyTrend() {
        const monthlyData = {};
        this.registrations.forEach(reg => {
            const date = new Date(reg.registrationDate);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
        });
        return monthlyData;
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
}

// Global functions for HTML onclick handlers
function openAddEventModal() {
    adminManager.openAddEventModal();
}

function closeEventModal() {
    adminManager.closeEventModal();
}

function openAddMajorModal() {
    adminManager.openAddMajorModal();
}

function closeMajorModal() {
    adminManager.closeMajorModal();
}

function openAddMemberModal() {
    adminManager.openAddMemberModal();
}

function closeMemberModal() {
    adminManager.closeMemberModal();
}

function filterEvents() {
    adminManager.filterEvents();
}

function filterRegistrations() {
    adminManager.filterRegistrations();
}

function filterMajors() {
    adminManager.filterMajors();
}

function filterMembers() {
    adminManager.filterMembers();
}

function exportEvents() {
    adminManager.exportEvents();
}

function exportRegistrations() {
    adminManager.exportRegistrations();
}

function exportMajors() {
    adminManager.exportMajors();
}

function exportMembers() {
    adminManager.exportMembers();
}

function clearOldRegistrations() {
    adminManager.clearOldRegistrations();
}

function generateReport() {
    adminManager.generateReport();
}

// Content Management Functions
function openAddContentModal() {
    adminManager.openAddContentModal();
}

function closeContentModal() {
    adminManager.closeContentModal();
}

function filterContent() {
    adminManager.filterContent();
}

function exportContent() {
    adminManager.exportContent();
}

// User Management Functions
function openAddUserModal() {
    adminManager.openAddUserModal();
}

function closeUserModal() {
    adminManager.closeUserModal();
}

function filterUsers() {
    adminManager.filterUsers();
}

function exportUsers() {
    adminManager.exportUsers();
}

function bulkUserActions() {
    adminManager.bulkUserActions();
}

function closeBulkActionsModal() {
    adminManager.closeBulkActionsModal();
}

function executeBulkAction() {
    adminManager.executeBulkAction();
}

// System Management Functions
function saveSystemSettings() {
    adminManager.saveSystemSettings();
}

function exportSystemData() {
    adminManager.exportSystemData();
}

function resetSystem() {
    adminManager.resetSystem();
}

function createBackup() {
    adminManager.createBackup();
}

function backupWebsite() {
    adminManager.createBackup();
}

// Initialize admin manager when page loads
let adminManager;
document.addEventListener('DOMContentLoaded', function() {
    adminManager = new AdminEventManager();
    
    // Add some sample events if none exist
    if (adminManager.events.length === 0) {
        const sampleEvents = [
            {
                id: '1',
                name: 'Cybersecurity Workshop',
                date: '2025-02-15',
                time: '14:00',
                status: 'upcoming',
                description: 'Learn about digital security and cyber threats',
                maxRegistrations: 50,
                location: 'Main Hall',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                name: 'AI & Machine Learning Seminar',
                date: '2025-02-20',
                time: '10:00',
                status: 'upcoming',
                description: 'Introduction to artificial intelligence concepts',
                maxRegistrations: 75,
                location: 'Conference Room A',
                createdAt: new Date().toISOString()
            }
        ];
        adminManager.events = sampleEvents;
        localStorage.setItem('madaarEvents', JSON.stringify(sampleEvents));
        adminManager.loadEvents();
        adminManager.loadStats();
    }

    // Initialize additional data
    adminManager.initializeSystemData();
});
