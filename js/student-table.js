// Student Table Show Start
function studentGetFilteredList() {
    var searchText = document.getElementById("student-search").value.toLowerCase();
    var selectedStatus = document.getElementById("student-status-filter").value;
    var selectedCourse = document.getElementById("student-course-filter").value;

    var filteredStudents = studentList.filter(function(student) {
        var studentText = student.name + " " + student.course + " " + student.userId;
        var searchMatch = studentText.toLowerCase().includes(searchText);
        var statusMatch = selectedStatus === "all" || student.status === selectedStatus;
        var courseMatch = selectedCourse === "all" || student.course === selectedCourse;

        return searchMatch && statusMatch && courseMatch;
    });

    if (studentSortField) {
        filteredStudents.sort(function(a, b) {
            if (studentSortField === "fee") {
                return (a.fee - b.fee) * studentSortDirection;
            }
            return String(a[studentSortField]).localeCompare(String(b[studentSortField])) * studentSortDirection;
        });
    }

    return filteredStudents;
}

function studentShowTable() {
    var filteredStudents = studentGetFilteredList();
    var totalStudents = filteredStudents.length;
    var totalPages = Math.ceil(totalStudents / studentPerPage);

    if (studentCurrentPage > totalPages && totalPages > 0) {
        studentCurrentPage = totalPages;
    }

    var startIndex = (studentCurrentPage - 1) * studentPerPage;
    var pageStudents = filteredStudents.slice(startIndex, startIndex + studentPerPage);
    var tableBody = document.getElementById("student-table-body");

    tableBody.innerHTML = "";

    pageStudents.forEach(function(student) {
        var statusClass = "student-status-" + student.status.toLowerCase();
        var row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="student-name-cell">
                    <img src="${student.photo}" alt="${student.name}">
                    <div>
                        <strong>${student.name}</strong>
                        <small>08 Mar, 2026</small>
                    </div>
                </div>
            </td>
            <td>${student.course}</td>
            <td>$${Number(student.fee).toFixed(2)}</td>
            <td>${student.userId}</td>
            <td><span class="student-status ${statusClass}">${student.status}</span></td>
            <td>
                <div class="student-actions">
                    <button class="student-edit-btn" onclick="studentEdit(${student.id})" title="Edit">
                        <i class="fa-regular fa-pen-to-square"></i>
                    </button>
                    <button class="student-delete-btn" onclick="studentDelete(${student.id})" title="Delete">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </td>
        `;

        tableBody.appendChild(row);
    });

    document.getElementById("student-empty").style.display =
        totalStudents === 0 ? "block" : "none";

    var firstStudent = totalStudents === 0 ? 0 : startIndex + 1;
    var lastStudent = Math.min(startIndex + studentPerPage, totalStudents);

    document.getElementById("student-page-info").textContent =
        "Showing " + firstStudent + "-" + lastStudent + " of " + totalStudents + " students";

    studentShowPagination(totalPages);
}
// Student Table Show End
