// Edit Student Start
function studentEdit(studentId) {
    var selectedStudent = studentList.find(function(student) {
        return student.id === studentId;
    });

    if (!selectedStudent) {
        return;
    }

    document.getElementById("student-edit-id").value = selectedStudent.id;
    document.getElementById("student-name").value = selectedStudent.name;
    document.getElementById("student-course").value = selectedStudent.course;
    document.getElementById("student-fee").value = selectedStudent.fee;
    document.getElementById("student-status").value = selectedStudent.status;
    document.getElementById("student-modal-title").textContent = "Edit Student";
    document.getElementById("student-modal").classList.add("student-modal-show");
}
// Edit Student End

// Delete Student Start
function studentDelete(studentId) {
    var confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        studentList = studentList.filter(function(student) {
            return student.id !== studentId;
        });

        studentUpdateCourseFilter();
        studentShowTable();
    }
}
// Delete Student End

// Course Filter Options Start
function studentUpdateCourseFilter() {
    var courseList = [];

    studentList.forEach(function(student) {
        if (!courseList.includes(student.course)) {
            courseList.push(student.course);
        }
    });

    var courseFilter = document.getElementById("student-course-filter");
    var selectedCourse = courseFilter.value;

    courseFilter.innerHTML = '<option value="all">All Courses</option>';

    courseList.forEach(function(course) {
        var option = document.createElement("option");
        option.value = course;
        option.textContent = course;
        courseFilter.appendChild(option);
    });

    if (courseList.includes(selectedCourse)) {
        courseFilter.value = selectedCourse;
    }
}
// Course Filter Options End

// Show Student List Start
studentUpdateCourseFilter();
studentShowTable();
// Show Student List End
