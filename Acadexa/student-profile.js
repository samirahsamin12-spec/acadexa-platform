// ========================================
// LEARNLINK STUDENT PROFILE
// ========================================

// ========================================
// GET CURRENT USER
// ========================================

let currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );

// ========================================
// GET ALL USERS
// ========================================

let users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// ========================================
// CHECK LOGIN
// ========================================

if (!currentUser) {

    alert("Please login first.");

    window.location.href =
        "login.html";

    throw new Error(
        "No current user found."
    );
}


// ========================================
// FIND USER FROM USERS
// ========================================

const userIndex =
    users.findIndex(
        function (user) {

            return (
                user.email &&
                currentUser.email &&
                user.email.toLowerCase() ===
                currentUser.email.toLowerCase()
            );

        }
    );


// ========================================
// CHECK STUDENT ACCOUNT
// ========================================

if (
    userIndex === -1 ||
    users[userIndex].type !== "Student"
) {

    alert(
        "Please login as a Student first."
    );

    localStorage.removeItem(
        "currentUser"
    );

    window.location.href =
        "login.html";

    throw new Error(
        "Student account not found."
    );
}


// ========================================
// SYNC CURRENT USER
// ========================================

// IMPORTANT:
// users-এর actual account-টাই currentUser হিসেবে রাখছি

currentUser =
    users[userIndex];

localStorage.setItem(
    "currentUser",
    JSON.stringify(currentUser)
);


// ========================================
// GET FORM
// ========================================

const form =
    document.getElementById(
        "studentProfileForm"
    );


// ========================================
// GET INPUTS
// ========================================

const fullName =
    document.getElementById(
        "fullName"
    );

const email =
    document.getElementById(
        "email"
    );

const phone =
    document.getElementById(
        "phone"
    );

const area =
    document.getElementById(
        "area"
    );

const institution =
    document.getElementById(
        "institution"
    );

const classYear =
    document.getElementById(
        "classYear"
    );

const subject =
    document.getElementById(
        "subject"
    );

const learningMethod =
    document.getElementById(
        "learningMethod"
    );

const about =
    document.getElementById(
        "about"
    );

const successMessage =
    document.getElementById(
        "successMessage"
    );


// ========================================
// LOAD BASIC INFORMATION
// ========================================

fullName.value =
    currentUser.name || "";

email.value =
    currentUser.email || "";


// ========================================
// LOAD EXISTING PROFILE
// ========================================

if (currentUser.profile) {

    phone.value =
        currentUser.profile.phone || "";

    area.value =
        currentUser.profile.area || "";

    institution.value =
        currentUser.profile.institution || "";

    classYear.value =
        currentUser.profile.classYear || "";

    subject.value =
        currentUser.profile.subject || "";

    learningMethod.value =
        currentUser.profile.learningMethod || "";

    about.value =
        currentUser.profile.about || "";
}


// ========================================
// SAVE PROFILE
// ========================================

form.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Update user name

        users[userIndex].name =
            fullName.value.trim();


        // Create profile INSIDE users

        users[userIndex].profile = {

            phone:
                phone.value.trim(),

            area:
                area.value.trim(),

            institution:
                institution.value.trim(),

            classYear:
                classYear.value.trim(),

            subject:
                subject.value,

            learningMethod:
                learningMethod.value,

            about:
                about.value.trim()

        };


        // =================================
        // SAVE USERS
        // =================================

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // =================================
        // UPDATE CURRENT USER
        // =================================

        currentUser.name =
            users[userIndex].name;

        currentUser.profile =
            users[userIndex].profile;


        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );


        // =================================
        // SUCCESS MESSAGE
        // =================================

        successMessage.classList.add(
            "show"
        );


        setTimeout(
            function () {

                successMessage.classList.remove(
                    "show"
                );

            },
            2500
        );

    }
);