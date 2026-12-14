// ========================================
// LEARNLINK TEACHER PROFILE
// ========================================


// ========================================
// GET FORM
// ========================================

const teacherForm =
    document.getElementById(
        "teacherForm"
    );


// ========================================
// CURRENT USER
// ========================================

let currentUser =
    JSON.parse(
        localStorage.getItem(
            "currentUser"
        )
    );


// ========================================
// LOGIN CHECK
// ========================================

if (!currentUser) {

    alert(
        "Please login first."
    );

    window.location.href =
        "login.html";

}


// ========================================
// GET INPUTS
// ========================================

const teacherName =
    document.getElementById(
        "teacherName"
    );

const teacherEmail =
    document.getElementById(
        "teacherEmail"
    );

const teacherType =
    document.getElementById(
        "teacherType"
    );

const teacherInstitution =
    document.getElementById(
        "teacherInstitution"
    );

const teacherSubject =
    document.getElementById(
        "teacherSubject"
    );

const teacherArea =
    document.getElementById(
        "teacherArea"
    );

const teacherExperience =
    document.getElementById(
        "teacherExperience"
    );

const teacherLevel =
    document.getElementById(
        "teacherLevel"
    );

const teacherPhone =
    document.getElementById(
        "teacherPhone"
    );

const teacherWhatsapp =
    document.getElementById(
        "teacherWhatsapp"
    );

const teacherTelegram =
    document.getElementById(
        "teacherTelegram"
    );

const teacherAbout =
    document.getElementById(
        "teacherAbout"
    );

const profileAvatar =
    document.getElementById(
        "profileAvatar"
    );


// ========================================
// LOAD PROFILE
// ========================================

function loadTeacherProfile() {

    let users =
        JSON.parse(
            localStorage.getItem(
                "users"
            )
        ) || [];


    const user =
        users.find(
            function (account) {

                return (
                    account.email ===
                    currentUser.email
                );

            }
        );


    if (!user) {

        alert(
            "Teacher account not found."
        );

        return;

    }


    // ================================
    // BASIC INFORMATION
    // ================================

    teacherName.value =
        user.name || "";


    teacherEmail.value =
        user.email || "";


    // Avatar

    if (user.name) {

        profileAvatar.textContent =
            user.name
                .charAt(0)
                .toUpperCase();

    }


    // ================================
    // PROFILE
    // ================================

    const profile =
        user.profile || {};


    teacherType.value =
        profile.teacherType || "";


    teacherInstitution.value =
        profile.institution || "";


    teacherSubject.value =
        profile.subject || "";


    teacherArea.value =
        profile.area || "";


    teacherExperience.value =
        profile.experience || "";


    teacherLevel.value =
        profile.level || "";


    teacherPhone.value =
        profile.phone || "";


    teacherWhatsapp.value =
        profile.whatsapp || "";


    teacherTelegram.value =
        profile.telegram || "";


    teacherAbout.value =
        profile.about || "";

}


// ========================================
// SAVE PROFILE
// ========================================

teacherForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        let users =
            JSON.parse(
                localStorage.getItem(
                    "users"
                )
            ) || [];


        // Find current account

        const index =
            users.findIndex(
                function (account) {

                    return (
                        account.email ===
                        currentUser.email
                    );

                }
            );


        if (index === -1) {

            alert(
                "Teacher account not found."
            );

            return;

        }


        // ================================
        // UPDATE NAME
        // ================================

        const newName =
            teacherName.value.trim();


        if (!newName) {

            alert(
                "Please enter your name."
            );

            teacherName.focus();

            return;

        }


        users[index].name =
            newName;


        // ================================
        // UPDATE PROFILE
        // ================================

        users[index].profile = {

            teacherType:
                teacherType.value,

            institution:
                teacherInstitution.value.trim(),

            subject:
                teacherSubject.value.trim(),

            area:
                teacherArea.value.trim(),

            experience:
                teacherExperience.value.trim(),

            level:
                teacherLevel.value.trim(),

            phone:
                teacherPhone.value.trim(),

            whatsapp:
                teacherWhatsapp.value.trim(),

            telegram:
                teacherTelegram.value.trim(),

            about:
                teacherAbout.value.trim()

        };


        // ================================
        // SAVE USERS
        // ================================

        localStorage.setItem(
            "users",
            JSON.stringify(
                users
            )
        );


        // ================================
        // UPDATE CURRENT USER
        // ================================

        currentUser =
            users[index];


        localStorage.setItem(
            "currentUser",
            JSON.stringify(
                currentUser
            )
        );


        // ================================
        // SUCCESS
        // ================================

        alert(
            "Profile saved successfully! 🎉"
        );


        window.location.href =
            "teacher-dashboard.html";

    }
);


// ========================================
// DELETE ACCOUNT
// ========================================

const deleteAccountBtn =
    document.getElementById(
        "deleteAccountBtn"
    );


deleteAccountBtn.addEventListener(
    "click",
    function () {

        const confirmed =
            confirm(
                "Are you sure you want to delete your LearnLink account?\n\nYour account and profile will be permanently removed."
            );


        if (!confirmed) {

            return;

        }


        let users =
            JSON.parse(
                localStorage.getItem(
                    "users"
                )
            ) || [];


        // Remove current account

        users =
            users.filter(
                function (account) {

                    return (
                        account.email !==
                        currentUser.email
                    );

                }
            );


        // Save users

        localStorage.setItem(
            "users",
            JSON.stringify(
                users
            )
        );


        // Remove login

        localStorage.removeItem(
            "currentUser"
        );


        // Remove selected profile

        localStorage.removeItem(
            "selectedTeacher"
        );


        alert(
            "Your account has been deleted successfully."
        );


        window.location.href =
            "index.html";

    }
);


// ========================================
// LOAD PROFILE ON OPEN
// ========================================

loadTeacherProfile();