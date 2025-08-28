
let students = [
    {"id": "STU001", "name": "Reshh", "email": "reshma@school.edu", "phone": "9876543210", "dob": "2003-05-15", "class": "CS-A", "status": "Active"},
    {"id": "STU002", "name": "Arjun Kumar", "email": "arjun@school.edu", "phone": "9876543211", "dob": "2003-03-20", "class": "CS-A", "status": "Active"},
    {"id": "STU003", "name": "Priya Sharma", "email": "priya@school.edu", "phone": "9876543212", "dob": "2003-07-10", "class": "CS-A", "status": "Active"},
    {"id": "STU004", "name": "Vikram Singh", "email": "vikram@school.edu", "phone": "9876543213", "dob": "2003-01-25", "class": "CS-B", "status": "Active"},
    {"id": "STU005", "name": "Anita Patel", "email": "anita@school.edu", "phone": "9876543214", "dob": "2003-09-12", "class": "CS-B", "status": "Active"},
    {"id": "STU006", "name": "Rajesh Gupta", "email": "rajesh@school.edu", "phone": "9876543215", "dob": "2003-11-08", "class": "CS-B", "status": "Active"},
    {"id": "STU007", "name": "Meera Joshi", "email": "meera@school.edu", "phone": "9876543216", "dob": "2003-04-18", "class": "IT-A", "status": "Active"},
    {"id": "STU008", "name": "Karan Mehta", "email": "karan@school.edu", "phone": "9876543217", "dob": "2003-06-30", "class": "IT-A", "status": "Active"},
    {"id": "STU009", "name": "Sneha Reddy", "email": "sneha@school.edu", "phone": "9876543218", "dob": "2003-02-14", "class": "IT-A", "status": "Active"},
    {"id": "STU010", "name": "Amit Verma", "email": "amit@school.edu", "phone": "9876543219", "dob": "2003-08-22", "class": "CS-A", "status": "Active"},
    {"id": "STU011", "name": "Kavya Nair", "email": "kavya@school.edu", "phone": "9876543220", "dob": "2003-12-05", "class": "CS-B", "status": "Active"},
    {"id": "STU012", "name": "Rohit Agarwal", "email": "rohit@school.edu", "phone": "9876543221", "dob": "2003-10-17", "class": "IT-A", "status": "Active"}
];

let classes = [
    {"id": "CS-A", "name": "Computer Science A", "section": "A", "teacher": "Dr. Ramesh Kumar", "academicYear": "2025-26", "students": 4},
    {"id": "CS-B", "name": "Computer Science B", "section": "B", "teacher": "Prof. Sunita Singh", "academicYear": "2025-26", "students": 3},
    {"id": "IT-A", "name": "Information Technology A", "section": "A", "teacher": "Mr. Ajay Sharma", "academicYear": "2025-26", "students": 3}
];

let attendance = [
    {"studentId": "STU001", "date": "2025-08-26", "status": "Present", "markedBy": "Dr. Ramesh Kumar"},
    {"studentId": "STU002", "date": "2025-08-26", "status": "Present", "markedBy": "Dr. Ramesh Kumar"},
    {"studentId": "STU003", "date": "2025-08-26", "status": "Absent", "markedBy": "Dr. Ramesh Kumar"},
    {"studentId": "STU004", "date": "2025-08-26", "status": "Present", "markedBy": "Prof. Sunita Singh"},
    {"studentId": "STU005", "date": "2025-08-26", "status": "Leave", "markedBy": "Prof. Sunita Singh"},
    {"studentId": "STU001", "date": "2025-08-25", "status": "Present", "markedBy": "Dr. Ramesh Kumar"},
    {"studentId": "STU002", "date": "2025-08-25", "status": "Present", "markedBy": "Dr. Ramesh Kumar"},
    {"studentId": "STU003", "date": "2025-08-25", "status": "Present", "markedBy": "Dr. Ramesh Kumar"},
    {"studentId": "STU004", "date": "2025-08-25", "status": "Absent", "markedBy": "Prof. Sunita Singh"},
    {"studentId": "STU005", "date": "2025-08-25", "status": "Present", "markedBy": "Prof. Sunita Singh"}
];

let teachers = [
    {"name": "Dr. Ramesh Kumar", "classes": ["CS-A"]},
    {"name": "Prof. Sunita Singh", "classes": ["CS-B"]},
    {"name": "Mr. Ajay Sharma", "classes": ["IT-A"]}
];

let currentUser = "Dr. Ramesh Kumar";
let currentRole = "admin";
let currentDate = "2025-08-27";
let attendanceChart = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    updateDashboard();
    populateDropdowns();
    renderStudentsTable();
    renderClassesGrid();
    setupDateInputs();
    updateRoleAccess();
}

function setupEventListeners() {
    // Sidebar navigation
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const module = item.dataset.module;
            switchModule(module);
        });
    });

    // Role switcher
    const roleSelect = document.getElementById('roleSelect');
    if (roleSelect) {
        roleSelect.addEventListener('change', (e) => {
            currentRole = e.target.value;
            updateRoleAccess();
            updateCurrentUser();
        });
    }

    // Search and filters
    const studentSearch = document.getElementById('studentSearch');
    if (studentSearch) {
        studentSearch.addEventListener('input', filterStudents);
    }
    
    const classFilter = document.getElementById('classFilter');
    if (classFilter) {
        classFilter.addEventListener('change', filterStudents);
    }

    // Set up current date for attendance
    const today = new Date().toISOString().split('T')[0];
    const attendanceDate = document.getElementById('attendanceDate');
    const bulkDate = document.getElementById('bulkDate');
    const reportMonth = document.getElementById('reportMonth');
    
    if (attendanceDate) attendanceDate.value = today;
    if (bulkDate) bulkDate.value = today;
    if (reportMonth) reportMonth.value = today.substring(0, 7);

    // Modal close handlers
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });

    // Modal background close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// Global function for switching modules (needed for onclick handlers)
window.switchModule = function(moduleName) {
    console.log('Switching to module:', moduleName);
    
    // Update sidebar active state
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
    const activeItem = document.querySelector(`[data-module="${moduleName}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }

    // Show/hide modules
    document.querySelectorAll('.module').forEach(module => {
        module.classList.remove('active');
    });
    const targetModule = document.getElementById(moduleName);
    if (targetModule) {
        targetModule.classList.add('active');
    }

    // Module-specific initialization
    if (moduleName === 'dashboard') {
        updateDashboard();
    } else if (moduleName === 'students') {
        renderStudentsTable();
    } else if (moduleName === 'classes') {
        renderClassesGrid();
    } else if (moduleName === 'attendance') {
        populateAttendanceDropdowns();
    } else if (moduleName === 'reports') {
        generateReport();
    }
};

function updateRoleAccess() {
    const isTeacher = currentRole === 'teacher';
    
    // Hide/show elements based on role
    if (isTeacher) {
        // Teachers can only see their assigned classes
        const teacherClasses = teachers.find(t => t.name === currentUser)?.classes || [];
        
        // Filter students and classes based on teacher's classes
        filterByTeacherAccess(teacherClasses);
    }
}

function updateCurrentUser() {
    if (currentRole === 'teacher') {
        currentUser = "Dr. Ramesh Kumar"; // Default teacher
    } else {
        currentUser = "Admin User";
    }
    const currentUserElement = document.getElementById('currentUser');
    if (currentUserElement) {
        currentUserElement.textContent = currentUser;
    }
}

function filterByTeacherAccess(teacherClasses) {
    // This would filter the data based on teacher's access
    // For demo purposes, we'll show all data but with limited actions
}

// Dashboard Functions
function updateDashboard() {
    updateStats();
    setTimeout(() => renderAttendanceChart(), 100); // Delay to ensure canvas is ready
}

function updateStats() {
    const totalStudents = students.length;
    const todayAttendance = attendance.filter(a => a.date === currentDate);
    
    const todayPresent = todayAttendance.filter(a => a.status === 'Present').length;
    const todayAbsent = todayAttendance.filter(a => a.status === 'Absent').length;
    const todayLeave = todayAttendance.filter(a => a.status === 'Leave').length;

    const totalStudentsEl = document.getElementById('totalStudents');
    const todayPresentEl = document.getElementById('todayPresent');
    const todayAbsentEl = document.getElementById('todayAbsent');
    const todayLeaveEl = document.getElementById('todayLeave');

    if (totalStudentsEl) totalStudentsEl.textContent = totalStudents;
    if (todayPresentEl) todayPresentEl.textContent = todayPresent;
    if (todayAbsentEl) todayAbsentEl.textContent = todayAbsent;
    if (todayLeaveEl) todayLeaveEl.textContent = todayLeave;
}

function renderAttendanceChart() {
    const chartCanvas = document.getElementById('attendanceChart');
    if (!chartCanvas) return;
    
    const ctx = chartCanvas.getContext('2d');
    
    if (attendanceChart) {
        attendanceChart.destroy();
    }

    // Generate sample monthly data
    const monthlyData = generateMonthlyAttendanceData();

    attendanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthlyData.labels,
            datasets: [{
                label: 'Present',
                data: monthlyData.present,
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.4
            }, {
                label: 'Absent',
                data: monthlyData.absent,
                borderColor: '#B4413C',
                backgroundColor: 'rgba(180, 65, 60, 0.1)',
                tension: 0.4
            }, {
                label: 'Leave',
                data: monthlyData.leave,
                borderColor: '#FFC185',
                backgroundColor: 'rgba(255, 193, 133, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function generateMonthlyAttendanceData() {
    const labels = [];
    const present = [];
    const absent = [];
    const leave = [];

    // Generate data for last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        
        const dayAttendance = attendance.filter(a => a.date === dateStr);
        present.push(dayAttendance.filter(a => a.status === 'Present').length);
        absent.push(dayAttendance.filter(a => a.status === 'Absent').length);
        leave.push(dayAttendance.filter(a => a.status === 'Leave').length);
    }

    return { labels, present, absent, leave };
}

// Student Management Functions
function renderStudentsTable() {
    const tbody = document.querySelector('#studentsTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.class}</td>
            <td><span class="status-${student.status.toLowerCase()}">${student.status}</span></td>
            <td>
                <button class="action-btn action-btn--edit" onclick="editStudent('${student.id}')">Edit</button>
                <button class="action-btn action-btn--view" onclick="viewStudentAttendance('${student.id}')">View</button>
                <button class="action-btn action-btn--delete" onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterStudents() {
    const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
    const classFilter = document.getElementById('classFilter').value;
    
    const filteredStudents = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm) || 
                            student.id.toLowerCase().includes(searchTerm) ||
                            student.email.toLowerCase().includes(searchTerm);
        const matchesClass = !classFilter || student.class === classFilter;
        
        return matchesSearch && matchesClass;
    });

    renderFilteredStudents(filteredStudents);
}

function renderFilteredStudents(filteredStudents) {
    const tbody = document.querySelector('#studentsTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    filteredStudents.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.class}</td>
            <td><span class="status-${student.status.toLowerCase()}">${student.status}</span></td>
            <td>
                <button class="action-btn action-btn--edit" onclick="editStudent('${student.id}')">Edit</button>
                <button class="action-btn action-btn--view" onclick="viewStudentAttendance('${student.id}')">View</button>
                <button class="action-btn action-btn--delete" onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Global functions for onclick handlers
window.showAddStudentForm = function() {
    const modalTitle = document.getElementById('studentModalTitle');
    const studentForm = document.getElementById('studentForm');
    const studentId = document.getElementById('studentId');
    
    if (modalTitle) modalTitle.textContent = 'Add Student';
    if (studentForm) studentForm.reset();
    if (studentId) studentId.value = '';
    
    showModal('studentModal');
};

window.editStudent = function(studentId) {
    const student = students.find(s => s.id === studentId);
    if (student) {
        const modalTitle = document.getElementById('studentModalTitle');
        if (modalTitle) modalTitle.textContent = 'Edit Student';
        
        const fields = {
            'studentId': student.id,
            'studentIdInput': student.id,
            'studentName': student.name,
            'studentEmail': student.email,
            'studentPhone': student.phone,
            'studentDob': student.dob,
            'studentClass': student.class,
            'studentStatus': student.status
        };
        
        Object.keys(fields).forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) element.value = fields[fieldId];
        });
        
        showModal('studentModal');
    }
};

window.saveStudent = function() {
    const studentId = document.getElementById('studentId').value;
    const studentData = {
        id: document.getElementById('studentIdInput').value,
        name: document.getElementById('studentName').value,
        email: document.getElementById('studentEmail').value,
        phone: document.getElementById('studentPhone').value,
        dob: document.getElementById('studentDob').value,
        class: document.getElementById('studentClass').value,
        status: document.getElementById('studentStatus').value
    };

    // Validation
    if (!studentData.id || !studentData.name || !studentData.email || !studentData.class) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (studentId) {
        // Update existing student
        const index = students.findIndex(s => s.id === studentId);
        if (index !== -1) {
            students[index] = studentData;
            showNotification('Student updated successfully!');
        }
    } else {
        // Add new student
        if (students.find(s => s.id === studentData.id)) {
            showNotification('Student ID already exists!', 'error');
            return;
        }
        students.push(studentData);
        showNotification('Student added successfully!');
    }

    closeModal('studentModal');
    renderStudentsTable();
    updateDashboard();
};

window.deleteStudent = function(studentId) {
    if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(s => s.id !== studentId);
        attendance = attendance.filter(a => a.studentId !== studentId);
        renderStudentsTable();
        updateDashboard();
        showNotification('Student deleted successfully!');
    }
};

window.viewStudentAttendance = function(studentId) {
    const student = students.find(s => s.id === studentId);
    const studentAttendance = attendance.filter(a => a.studentId === studentId);
    
    if (student) {
        const attendanceHtml = studentAttendance.map(a => `
            <div class="attendance-record">
                <span>${a.date}</span>
                <span class="status-${a.status.toLowerCase()}">${a.status}</span>
            </div>
        `).join('');

        const content = `
            <h3>${student.name} - Attendance History</h3>
            <div class="attendance-history">
                ${attendanceHtml || '<p>No attendance records found.</p>'}
            </div>
        `;
        
        const reportContent = document.getElementById('reportContent');
        if (reportContent) {
            reportContent.innerHTML = content;
        }
        switchModule('reports');
    }
};

// Class Management Functions
function renderClassesGrid() {
    const grid = document.getElementById('classesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';

    classes.forEach(cls => {
        const classStudents = students.filter(s => s.class === cls.id);
        const card = document.createElement('div');
        card.className = 'class-card';
        card.innerHTML = `
            <h3>${cls.name}</h3>
            <div class="class-info">
                <div class="class-info-item">
                    <span>Section:</span>
                    <strong>${cls.section}</strong>
                </div>
                <div class="class-info-item">
                    <span>Teacher:</span>
                    <strong>${cls.teacher}</strong>
                </div>
                <div class="class-info-item">
                    <span>Students:</span>
                    <strong>${classStudents.length}</strong>
                </div>
                <div class="class-info-item">
                    <span>Academic Year:</span>
                    <strong>${cls.academicYear}</strong>
                </div>
            </div>
            <div class="class-actions">
                <button class="btn btn--sm btn--outline" onclick="editClass('${cls.id}')">Edit</button>
                <button class="btn btn--sm btn--secondary" onclick="viewClassAttendance('${cls.id}')">View Stats</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.showAddClassForm = function() {
    const modalTitle = document.getElementById('classModalTitle');
    const classForm = document.getElementById('classForm');
    const classId = document.getElementById('classId');
    
    if (modalTitle) modalTitle.textContent = 'Add Class';
    if (classForm) classForm.reset();
    if (classId) classId.value = '';
    
    showModal('classModal');
};

window.editClass = function(classId) {
    const cls = classes.find(c => c.id === classId);
    if (cls) {
        const modalTitle = document.getElementById('classModalTitle');
        if (modalTitle) modalTitle.textContent = 'Edit Class';
        
        const fields = {
            'classId': cls.id,
            'classIdInput': cls.id,
            'className': cls.name,
            'classSection': cls.section,
            'classTeacher': cls.teacher,
            'academicYear': cls.academicYear
        };
        
        Object.keys(fields).forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) element.value = fields[fieldId];
        });
        
        showModal('classModal');
    }
};

window.saveClass = function() {
    const classId = document.getElementById('classId').value;
    const classData = {
        id: document.getElementById('classIdInput').value,
        name: document.getElementById('className').value,
        section: document.getElementById('classSection').value,
        teacher: document.getElementById('classTeacher').value,
        academicYear: document.getElementById('academicYear').value
    };

    if (!classData.id || !classData.name || !classData.teacher) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (classId) {
        // Update existing class
        const index = classes.findIndex(c => c.id === classId);
        if (index !== -1) {
            classes[index] = classData;
            showNotification('Class updated successfully!');
        }
    } else {
        // Add new class
        if (classes.find(c => c.id === classData.id)) {
            showNotification('Class ID already exists!', 'error');
            return;
        }
        classes.push(classData);
        showNotification('Class added successfully!');
    }

    closeModal('classModal');
    renderClassesGrid();
    populateDropdowns();
};

window.viewClassAttendance = function(classId) {
    const cls = classes.find(c => c.id === classId);
    const classStudents = students.filter(s => s.class === classId);
    
    if (cls) {
        const statsHtml = classStudents.map(student => {
            const studentAttendance = attendance.filter(a => a.studentId === student.id);
            const presentCount = studentAttendance.filter(a => a.status === 'Present').length;
            const totalCount = studentAttendance.length;
            const percentage = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;
            
            return `
                <div class="student-stat">
                    <span>${student.name}</span>
                    <span>${percentage}% (${presentCount}/${totalCount})</span>
                </div>
            `;
        }).join('');

        const content = `
            <h3>${cls.name} - Attendance Statistics</h3>
            <div class="class-stats">
                ${statsHtml || '<p>No attendance data available.</p>'}
            </div>
        `;
        
        const reportContent = document.getElementById('reportContent');
        if (reportContent) {
            reportContent.innerHTML = content;
        }
        switchModule('reports');
    }
};

// Attendance Functions
function populateAttendanceDropdowns() {
    // Populate student dropdown
    const studentSelect = document.getElementById('attendanceStudent');
    if (studentSelect) {
        studentSelect.innerHTML = '<option value="">Select Student</option>';
        students.forEach(student => {
            const option = document.createElement('option');
            option.value = student.id;
            option.textContent = `${student.name} (${student.class})`;
            studentSelect.appendChild(option);
        });
    }

    // Populate class dropdown for bulk attendance
    const classSelect = document.getElementById('bulkClass');
    if (classSelect) {
        classSelect.innerHTML = '<option value="">Select Class</option>';
        classes.forEach(cls => {
            const option = document.createElement('option');
            option.value = cls.id;
            option.textContent = cls.name;
            classSelect.appendChild(option);
        });
    }
}

window.switchAttendanceTab = function(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.attendance-tab').forEach(tab => tab.classList.remove('active'));
    
    const activeBtn = document.querySelector(`[onclick="switchAttendanceTab('${tab}')"]`);
    const activeTab = document.getElementById(`${tab}Attendance`);
    
    if (activeBtn) activeBtn.classList.add('active');
    if (activeTab) activeTab.classList.add('active');
};

window.markIndividualAttendance = function() {
    const studentId = document.getElementById('attendanceStudent').value;
    const date = document.getElementById('attendanceDate').value;
    const status = document.getElementById('attendanceStatus').value;

    if (!studentId || !date || !status) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Validate date is not in future
    if (date > currentDate) {
        showNotification('Cannot mark attendance for future dates', 'error');
        return;
    }

    // Check for duplicate attendance
    const existingAttendance = attendance.find(a => a.studentId === studentId && a.date === date);
    if (existingAttendance) {
        if (confirm('Attendance already marked for this student on this date. Do you want to update it?')) {
            existingAttendance.status = status;
            existingAttendance.markedBy = currentUser;
            showNotification('Attendance updated successfully!');
        }
        return;
    }

    // Add new attendance record
    attendance.push({
        studentId: studentId,
        date: date,
        status: status,
        markedBy: currentUser
    });

    showNotification('Attendance marked successfully!');
    updateDashboard();
    
    // Reset form
    const studentSelect = document.getElementById('attendanceStudent');
    const statusSelect = document.getElementById('attendanceStatus');
    if (studentSelect) studentSelect.value = '';
    if (statusSelect) statusSelect.value = 'Present';
};

window.loadClassStudents = function() {
    const classId = document.getElementById('bulkClass').value;
    const date = document.getElementById('bulkDate').value;
    const container = document.getElementById('bulkStudentsList');
    const submitBtn = document.getElementById('bulkSubmitBtn');
    
    if (!container) return;
    
    if (!classId) {
        container.innerHTML = '';
        if (submitBtn) submitBtn.disabled = true;
        return;
    }

    const classStudents = students.filter(s => s.class === classId);
    
    container.innerHTML = classStudents.map(student => {
        const existingAttendance = attendance.find(a => a.studentId === student.id && a.date === date);
        const currentStatus = existingAttendance ? existingAttendance.status : 'Present';
        
        return `
            <div class="student-attendance-item">
                <div class="student-info">
                    <h4>${student.name}</h4>
                    <p>${student.id}</p>
                </div>
                <div class="attendance-controls">
                    <label class="attendance-radio">
                        <input type="radio" name="attendance_${student.id}" value="Present" ${currentStatus === 'Present' ? 'checked' : ''}>
                        Present
                    </label>
                    <label class="attendance-radio">
                        <input type="radio" name="attendance_${student.id}" value="Absent" ${currentStatus === 'Absent' ? 'checked' : ''}>
                        Absent
                    </label>
                    <label class="attendance-radio">
                        <input type="radio" name="attendance_${student.id}" value="Leave" ${currentStatus === 'Leave' ? 'checked' : ''}>
                        Leave
                    </label>
                </div>
            </div>
        `;
    }).join('');

    if (submitBtn) submitBtn.disabled = false;
};

window.markBulkAttendance = function() {
    const classId = document.getElementById('bulkClass').value;
    const date = document.getElementById('bulkDate').value;

    if (!classId || !date) {
        showNotification('Please select class and date', 'error');
        return;
    }

    if (date > currentDate) {
        showNotification('Cannot mark attendance for future dates', 'error');
        return;
    }

    const classStudents = students.filter(s => s.class === classId);
    let updatedCount = 0;
    let newCount = 0;

    classStudents.forEach(student => {
        const selectedStatus = document.querySelector(`input[name="attendance_${student.id}"]:checked`)?.value;
        if (selectedStatus) {
            const existingAttendance = attendance.find(a => a.studentId === student.id && a.date === date);
            
            if (existingAttendance) {
                existingAttendance.status = selectedStatus;
                existingAttendance.markedBy = currentUser;
                updatedCount++;
            } else {
                attendance.push({
                    studentId: student.id,
                    date: date,
                    status: selectedStatus,
                    markedBy: currentUser
                });
                newCount++;
            }
        }
    });

    showNotification(`Attendance saved! ${newCount} new records, ${updatedCount} updated.`);
    updateDashboard();
};

// Reports Functions
window.generateReport = function() {
    const reportType = document.getElementById('reportType').value;
    const reportClass = document.getElementById('reportClass').value;
    const reportMonth = document.getElementById('reportMonth').value;
    
    let content = '';

    switch (reportType) {
        case 'monthly':
            content = generateMonthlyReport(reportClass, reportMonth);
            break;
        case 'daily':
            content = generateDailyReport(reportClass);
            break;
        case 'class':
            content = generateClassReport();
            break;
    }

    const reportContent = document.getElementById('reportContent');
    if (reportContent) {
        reportContent.innerHTML = content;
    }
};

function generateMonthlyReport(classFilter, month) {
    const filteredStudents = classFilter ? students.filter(s => s.class === classFilter) : students;
    const monthStart = month + '-01';
    const monthEnd = month + '-31';
    
    const reportData = filteredStudents.map(student => {
        const studentAttendance = attendance.filter(a => 
            a.studentId === student.id && 
            a.date >= monthStart && 
            a.date <= monthEnd
        );
        
        const present = studentAttendance.filter(a => a.status === 'Present').length;
        const absent = studentAttendance.filter(a => a.status === 'Absent').length;
        const leave = studentAttendance.filter(a => a.status === 'Leave').length;
        const total = studentAttendance.length;
        const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
        
        return {
            student,
            present,
            absent,
            leave,
            total,
            percentage
        };
    });

    return `
        <h3>Monthly Attendance Report - ${month}</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Class</th>
                        <th>Present</th>
                        <th>Absent</th>
                        <th>Leave</th>
                        <th>Total</th>
                        <th>Percentage</th>
                    </tr>
                </thead>
                <tbody>
                    ${reportData.map(data => `
                        <tr>
                            <td>${data.student.name}</td>
                            <td>${data.student.class}</td>
                            <td>${data.present}</td>
                            <td>${data.absent}</td>
                            <td>${data.leave}</td>
                            <td>${data.total}</td>
                            <td>${data.percentage}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function generateDailyReport(classFilter) {
    const today = currentDate;
    const todayAttendance = attendance.filter(a => a.date === today);
    const filteredAttendance = classFilter ? 
        todayAttendance.filter(a => {
            const student = students.find(s => s.id === a.studentId);
            return student && student.class === classFilter;
        }) : todayAttendance;

    return `
        <h3>Daily Attendance Report - ${today}</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Class</th>
                        <th>Status</th>
                        <th>Marked By</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredAttendance.map(record => {
                        const student = students.find(s => s.id === record.studentId);
                        return `
                            <tr>
                                <td>${student ? student.name : 'Unknown'}</td>
                                <td>${student ? student.class : 'Unknown'}</td>
                                <td><span class="status-${record.status.toLowerCase()}">${record.status}</span></td>
                                <td>${record.markedBy}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function generateClassReport() {
    const classStats = classes.map(cls => {
        const classStudents = students.filter(s => s.class === cls.id);
        const classAttendance = attendance.filter(a => {
            return classStudents.some(s => s.id === a.studentId);
        });
        
        const present = classAttendance.filter(a => a.status === 'Present').length;
        const absent = classAttendance.filter(a => a.status === 'Absent').length;
        const leave = classAttendance.filter(a => a.status === 'Leave').length;
        const total = classAttendance.length;
        const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
        
        return {
            class: cls,
            studentCount: classStudents.length,
            present,
            absent,
            leave,
            total,
            percentage
        };
    });

    return `
        <h3>Class-wise Attendance Summary</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Class</th>
                        <th>Students</th>
                        <th>Present</th>
                        <th>Absent</th>
                        <th>Leave</th>
                        <th>Total Records</th>
                        <th>Avg Percentage</th>
                    </tr>
                </thead>
                <tbody>
                    ${classStats.map(stat => `
                        <tr>
                            <td>${stat.class.name}</td>
                            <td>${stat.studentCount}</td>
                            <td>${stat.present}</td>
                            <td>${stat.absent}</td>
                            <td>${stat.leave}</td>
                            <td>${stat.total}</td>
                            <td>${stat.percentage}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

window.exportReport = function() {
    showNotification('Report exported successfully! (Simulation)');
};

// Utility Functions
function populateDropdowns() {
    // Populate class filters
    const classOptions = classes.map(cls => `<option value="${cls.id}">${cls.name}</option>`).join('');
    
    const classFilter = document.getElementById('classFilter');
    const studentClass = document.getElementById('studentClass');
    const reportClass = document.getElementById('reportClass');
    
    if (classFilter) {
        classFilter.innerHTML = '<option value="">All Classes</option>' + classOptions;
    }
    if (studentClass) {
        studentClass.innerHTML = '<option value="">Select Class</option>' + classOptions;
    }
    if (reportClass) {
        reportClass.innerHTML = '<option value="">All Classes</option>' + classOptions;
    }
}

function setupDateInputs() {
    const today = new Date().toISOString().split('T')[0];
    const attendanceDate = document.getElementById('attendanceDate');
    const bulkDate = document.getElementById('bulkDate');
    
    if (attendanceDate) attendanceDate.max = today;
    if (bulkDate) bulkDate.max = today;
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const messageElement = document.getElementById('notificationMessage');
    
    if (!notification || !messageElement) return;
    
    messageElement.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.remove('hidden');
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 300);
    }, 3000);
}