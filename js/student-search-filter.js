// Student Search Start
document.getElementById("student-search").addEventListener("input", function() {
    studentCurrentPage = 1;
    studentShowTable();
});
// Student Search End

// Student Filter Start
document.getElementById("student-filter-btn").addEventListener("click", function() {
    document.getElementById("student-filter-menu").classList.toggle("student-filter-open");
});

document.getElementById("student-status-filter").addEventListener("change", function() {
    studentCurrentPage = 1;
    studentShowTable();
});

document.getElementById("student-course-filter").addEventListener("change", function() {
    studentCurrentPage = 1;
    studentShowTable();
});

document.getElementById("student-clear-filter").addEventListener("click", function() {
    document.getElementById("student-status-filter").value = "all";
    document.getElementById("student-course-filter").value = "all";
    document.getElementById("student-search").value = "";
    studentCurrentPage = 1;
    studentShowTable();
});
// Student Filter End

// Student Table Sorting Start
document.querySelectorAll(".student-table th[data-sort]").forEach(function(tableHeading) {
    tableHeading.addEventListener("click", function() {
        var selectedField = this.getAttribute("data-sort");

        if (studentSortField === selectedField) {
            studentSortDirection = studentSortDirection * -1;
        } else {
            studentSortField = selectedField;
            studentSortDirection = 1;
        }

        studentShowTable();
    });
});
// Student Table Sorting End

// Student Cancel Button Start
document.getElementById("student-cancel-btn").addEventListener("click", function() {
    document.getElementById("student-search").value = "";
    document.getElementById("student-status-filter").value = "all";
    document.getElementById("student-course-filter").value = "all";
    studentCurrentPage = 1;
    studentShowTable();
});
// Student Cancel Button End

// Date Button Start
document.getElementById("student-date-btn").addEventListener("click", function() {
    alert("Date range can be connected to a date picker when required.");
});
// Date Button End
