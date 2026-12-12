// Student Sample Data Start
var studentList = [
    { id: 1, name: "Miles Freddy", course: "Python Basic Live", fee: 149, userId: "#bl54121", status: "Active", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 2, name: "Henry Charles", course: "Web Development", fee: 149, userId: "#bl54122", status: "Suspend", photo: "https://randomuser.me/api/portraits/men/45.jpg" },
    { id: 3, name: "Julio Brooklyn", course: "Creative Thinking", fee: 149, userId: "#bl54123", status: "Pending", photo: "https://randomuser.me/api/portraits/men/52.jpg" },
    { id: 4, name: "Hawkins Charls", course: "Node & Express", fee: 149, userId: "#bl54124", status: "Active", photo: "https://randomuser.me/api/portraits/men/61.jpg" },
    { id: 5, name: "Abraham Flores", course: "UI/UX Design", fee: 149, userId: "#bl54125", status: "Active", photo: "https://randomuser.me/api/portraits/men/22.jpg" },
    { id: 6, name: "Guy Alexandra", course: "API Testing", fee: 149, userId: "#bl54126", status: "Pending", photo: "https://randomuser.me/api/portraits/women/28.jpg" },
    { id: 7, name: "Lissa Alexander", course: "Python Basic Live", fee: 149, userId: "#bl54127", status: "Active", photo: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 8, name: "Jimmy Wilson", course: "Web Development", fee: 149, userId: "#bl54128", status: "Active", photo: "https://randomuser.me/api/portraits/men/75.jpg" },
    { id: 9, name: "Sams Wilson", course: "Creative Thinking", fee: 149, userId: "#bl54129", status: "Pending", photo: "https://randomuser.me/api/portraits/men/18.jpg" },
    { id: 10, name: "Tom Steward", course: "API Testing", fee: 149, userId: "#bl54130", status: "Active", photo: "https://randomuser.me/api/portraits/men/11.jpg" },
    { id: 11, name: "Ginger Howard", course: "Node & Express", fee: 149, userId: "#bl54131", status: "Active", photo: "https://randomuser.me/api/portraits/women/65.jpg" },
    { id: 12, name: "Olivia Martin", course: "UI/UX Design", fee: 149, userId: "#bl54132", status: "Pending", photo: "https://randomuser.me/api/portraits/women/12.jpg" }
];

var studentCurrentPage = 1;
var studentPerPage = 10;
var studentSortField = "";
var studentSortDirection = 1;

document.getElementById("student-current-date").textContent =
    new Date().toLocaleDateString("en-GB");
// Student Sample Data End
