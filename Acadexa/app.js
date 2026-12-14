// ========================================
// LearnLink - Main JavaScript
// ========================================


// ================================
// DARK / LIGHT MODE
// ================================

const themeBtn = document.getElementById("themeBtn");


// আগের theme মনে রাখবে
const savedTheme = localStorage.getItem("learnlink-theme");


if (savedTheme === "light") {

    document.body.classList.add("light");

    if (themeBtn) {
        themeBtn.textContent = "☀️";
    }

} else {

    document.body.classList.remove("light");

    if (themeBtn) {
        themeBtn.textContent = "🌙";
    }

}


// Button click

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("light");


        if (document.body.classList.contains("light")) {

            themeBtn.textContent = "☀️";

            localStorage.setItem(
                "learnlink-theme",
                "light"
            );

        } else {

            themeBtn.textContent = "🌙";

            localStorage.setItem(
                "learnlink-theme",
                "dark"
            );

        }

    });

}



// ================================
// REGISTERED USER COUNTS
// ================================

function updateHomeStatistics() {

    const students =
        JSON.parse(
            localStorage.getItem("students")
        ) || [];


    const teachers =
        JSON.parse(
            localStorage.getItem("teachers")
        ) || [];


    const skills =
        JSON.parse(
            localStorage.getItem("skills")
        ) || [];


    const studentCount =
        document.getElementById(
            "studentCount"
        );


    const teacherCount =
        document.getElementById(
            "teacherCount"
        );


    const skillCount =
        document.getElementById(
            "skillCount"
        );


    if (studentCount) {

        studentCount.textContent =
            students.length;

    }


    if (teacherCount) {

        teacherCount.textContent =
            teachers.length;

    }


    if (skillCount) {

        skillCount.textContent =
            skills.length;

    }

}


// Page load হলে statistics update

updateHomeStatistics();



// ================================
// SMOOTH PAGE ANIMATION
// ================================

const cards =
    document.querySelectorAll(
        ".feature-card, .stat-card, .steps > div"
    );


cards.forEach(function (card) {

    card.addEventListener(
        "mouseenter",
        function () {

            card.style.transform =
                "translateY(-5px)";

        }
    );


    card.addEventListener(
        "mouseleave",
        function () {

            card.style.transform =
                "";

        }
    );

});



// ================================
// CHECK LOGIN STATUS
// ================================

const loggedUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


const loginLink =
    document.querySelector(
        '.login-pill'
    );


if (
    loggedUser &&
    loginLink
) {

    loginLink.textContent =
        "Dashboard";


    if (
        loggedUser.type ===
        "Student"
    ) {

        loginLink.href =
            "student-dashboard.html";

    }

    else if (
        loggedUser.type ===
        "Teacher"
    ) {

        loginLink.href =
            "teacher-dashboard.html";

    }

    else if (
        loggedUser.type ===
        "Skill Learner"
    ) {

        loginLink.href =
            "skill-dashboard.html";

    }

}