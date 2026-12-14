// ========================================
// LEARNLINK LOGIN
// ========================================

const loginForm = document.getElementById("loginForm");

const passwordInput =
    document.getElementById("loginPassword");

const togglePassword =
    document.getElementById("togglePassword");


// ========================================
// SHOW / HIDE PASSWORD
// ========================================

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "🙈";

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "👁";

    }

});


// ========================================
// LOGIN
// ========================================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const email =
        document.getElementById("loginEmail")
            .value
            .trim()
            .toLowerCase();


    const password =
        passwordInput.value;


    // Get users

    const users =
        JSON.parse(
            localStorage.getItem("users")
        ) || [];


    // Find user

    const user =
        users.find(function (account) {

            return (
                account.email === email &&
                account.password === password
            );

        });


    // Wrong login

    if (!user) {

        alert(
            "Incorrect email or password."
        );

        return;

    }


    // Save current user

    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );


    // ========================================
    // REDIRECT
    // ========================================

    if (user.type === "Student") {

        window.location.href =
            "student-dashboard.html";

    }

    else if (user.type === "Teacher") {

        window.location.href =
            "teacher-dashboard.html";

    }

    else if (
        user.type === "Skill Learner" ||
        user.type === "SkillLearner"
    ) {

        window.location.href =
            "skill-dashboard.html";

    }

    else {

        alert(
            "Account type is not recognized."
        );

    }

});