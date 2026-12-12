// Add Student Form Start
function studentOpenModal() {
    document.getElementById("student-form").reset();
    document.getElementById("student-edit-id").value = "";
    document.getElementById("student-modal-title").textContent = "Add Student";
    document.getElementById("student-modal").classList.add("student-modal-show");
}

function studentCloseModal() {
    document.getElementById("student-modal").classList.remove("student-modal-show");
}

document.getElementById("student-add-btn").addEventListener("click", studentOpenModal);
document.getElementById("student-modal-close").addEventListener("click", studentCloseModal);
document.getElementById("student-form-cancel").addEventListener("click", studentCloseModal);

document.getElementById("student-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        studentCloseModal();
    }
});

document.getElementById("student-form").addEventListener("submit", function(event) {
    event.preventDefault();

    var editId = document.getElementById("student-edit-id").value;
    var studentName = document.getElementById("student-name").value.trim();
    var studentCourse = document.getElementById("student-course").value;
    var studentFee = Number(document.getElementById("student-fee").value);
    var studentStatus = document.getElementById("student-status").value;

    if (studentName === "") {
        alert("Please enter student name.");
        return;
    }

    // Update Student Start
    if (editId) {
        var oldStudent = studentList.find(function(student) {
            return student.id === Number(editId);
        });

        oldStudent.name = studentName;
        oldStudent.course = studentCourse;
        oldStudent.fee = studentFee;
        oldStudent.status = studentStatus;
    } else {
        // Save New Student Start
        var newId = studentList.length ? Math.max.apply(null, studentList.map(function(student) {
            return student.id;
        })) + 1 : 1;

        studentList.push({
            id: newId,
            name: studentName,
            course: studentCourse,
            fee: studentFee,
            userId: "#bl" + (54120 + newId),
            status: studentStatus,
            photo: "https://randomuser.me/api/portraits/lego/" + (newId % 10) + ".jpg"
        });
        // Save New Student End
    }
    // Update Student End

    studentUpdateCourseFilter();
    studentCloseModal();
    studentCurrentPage = 1;
    studentShowTable();
});
// Add Student Form End
