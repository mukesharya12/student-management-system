// Student Pagination Start
function studentShowPagination(totalPages) {
    var pagination = document.getElementById("student-pagination");
    pagination.innerHTML = "";

    var previousButton = document.createElement("button");
    previousButton.className = "student-page-btn";
    previousButton.innerHTML = '<i class="fa-solid fa-angle-left"></i>';
    previousButton.disabled = studentCurrentPage === 1;
    previousButton.onclick = function() {
        if (studentCurrentPage > 1) {
            studentCurrentPage--;
            studentShowTable();
        }
    };
    pagination.appendChild(previousButton);

    for (var page = 1; page <= totalPages; page++) {
        var pageButton = document.createElement("button");
        pageButton.className = "student-page-btn";
        if (page === studentCurrentPage) {
            pageButton.classList.add("student-page-active");
        }
        pageButton.textContent = page;
        pageButton.onclick = function() {
            studentCurrentPage = Number(this.textContent);
            studentShowTable();
        };
        pagination.appendChild(pageButton);
    }

    var nextButton = document.createElement("button");
    nextButton.className = "student-page-btn";
    nextButton.innerHTML = '<i class="fa-solid fa-angle-right"></i>';
    nextButton.disabled = studentCurrentPage === totalPages || totalPages === 0;
    nextButton.onclick = function() {
        if (studentCurrentPage < totalPages) {
            studentCurrentPage++;
            studentShowTable();
        }
    };
    pagination.appendChild(nextButton);
}
// Student Pagination End
