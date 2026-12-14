// =====================================
// LEARNLINK SKILL DASHBOARD
// =====================================


// Get current user

const currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


// =====================================
// LOGIN CHECK
// =====================================

if (!currentUser) {

    alert("Please login first.");

    window.location.href =
        "login.html";

}


// =====================================
// ACCOUNT TYPE CHECK
// =====================================

if (
    currentUser &&
    currentUser.type !== "Skill Learner" &&
    currentUser.type !== "SkillLearner"
) {

    alert(
        "This dashboard is only for Skill Learners."
    );

    window.location.href =
        "login.html";

}


// =====================================
// SHOW USER NAME
// =====================================

if (currentUser) {

    const name =
        currentUser.name || "Skill Learner";


    document.getElementById(
        "sideName"
    ).textContent = name;


    document.getElementById(
        "topName"
    ).textContent = name;


    document.getElementById(
        "sideAvatar"
    ).textContent =
        name.charAt(0).toUpperCase();


    document.getElementById(
        "topAvatar"
    ).textContent =
        name.charAt(0).toUpperCase();

}


// =====================================
// LOGOUT
// =====================================

document
    .getElementById("logoutBtn")
    .addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "currentUser"
            );


            window.location.href =
                "login.html";

        }
    );

