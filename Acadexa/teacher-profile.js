// ==========================================
// LEARNLINK TEACHER PROFILE
// ==========================================


// ==========================================
// GET FORM
// ==========================================

const teacherProfileForm =
    document.getElementById("teacherProfileForm");


// ==========================================
// CURRENT USER
// ==========================================

let currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


// ==========================================
// LOGIN CHECK
// ==========================================

if (!currentUser) {

    alert("Please login first.");

    window.location.href =
        "login.html";

}


// ==========================================
// ACCOUNT TYPE CHECK
// ==========================================

if (
    currentUser &&
    currentUser.type !== "Teacher"
) {

    alert(
        "This page is only for Teacher accounts."
    );

    window.location.href =
        "login.html";

}


// ==========================================
// GET USERS
// ==========================================

let users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// ==========================================
// FIND TEACHER
// ==========================================

let teacherIndex =
    users.findIndex(
        function (user) {

            return (
                user.email ===
                currentUser.email
            );

        }
    );


// ==========================================
// ACCOUNT NOT FOUND
// ==========================================

if (teacherIndex === -1) {

    alert(
        "Teacher account could not be found."
    );

    window.location.href =
        "login.html";

}


// ==========================================
// FORM ELEMENTS
// ==========================================

const teacherName =
    document.getElementById("teacherName");

const teacherEmail =
    document.getElementById("teacherEmail");

const teacherType =
    document.getElementById("teacherType");

const institution =
    document.getElementById("institution");

const subject =
    document.getElementById("subject");

const experience =
    document.getElementById("experience");

const area =
    document.getElementById("area");

const phone =
    document.getElementById("phone");

const whatsapp =
    document.getElementById("whatsapp");

const telegram =
    document.getElementById("telegram");

const about =
    document.getElementById("about");


// ==========================================
// PREVIEW ELEMENTS
// ==========================================

const previewName =
    document.getElementById("previewName");

const previewEmail =
    document.getElementById("previewEmail");

const previewInstitution =
    document.getElementById(
        "previewInstitution"
    );

const previewSubject =
    document.getElementById(
        "previewSubject"
    );

const previewArea =
    document.getElementById(
        "previewArea"
    );

const previewExperience =
    document.getElementById(
        "previewExperience"
    );

const completionPercent =
    document.getElementById(
        "completionPercent"
    );

const completionBar =
    document.getElementById(
        "completionBar"
    );


// ==========================================
// LOAD PROFILE
// ==========================================

function loadTeacherProfile() {

    const teacher =
        users[teacherIndex];

    const profile =
        teacher.profile || {};


    // ======================================
    // BASIC INFORMATION
    // ======================================

    teacherName.value =
        teacher.name || "";

    teacherEmail.value =
        teacher.email || "";


    // ======================================
    // LEFT PREVIEW
    // ======================================

    previewName.textContent =
        teacher.name || "Teacher";

    previewEmail.textContent =
        teacher.email || "Email not available";


    // ======================================
    // PROFILE INFORMATION
    // ======================================

    teacherType.value =
        profile.teacherType || "";

    institution.value =
        profile.institution || "";

    subject.value =
        profile.subject || "";

    experience.value =
        profile.experience || "";

    area.value =
        profile.area || "";

    phone.value =
        profile.phone || "";

    whatsapp.value =
        profile.whatsapp || "";

    telegram.value =
        profile.telegram || "";

    about.value =
        profile.about || "";


    // ======================================
    // PREVIEW INFORMATION
    // ======================================

    if (previewInstitution) {

        previewInstitution.textContent =
            profile.institution ||
            "Not added";

    }


    if (previewSubject) {

        previewSubject.textContent =
            profile.subject ||
            "Not added";

    }


    if (previewArea) {

        previewArea.textContent =
            profile.area ||
            "Not added";

    }


    if (previewExperience) {

        previewExperience.textContent =
            profile.experience ||
            "Not added";

    }


    // ======================================
    // PROFILE COMPLETION
    // ======================================

    updateProfileCompletion();

}


// ==========================================
// PROFILE COMPLETION
// ==========================================

function updateProfileCompletion() {

    const fields = [

        teacherName.value.trim(),

        teacherType.value.trim(),

        institution.value.trim(),

        subject.value.trim(),

        experience.value.trim(),

        area.value.trim(),

        phone.value.trim(),

        whatsapp.value.trim(),

        telegram.value.trim(),

        about.value.trim()

    ];


    const completed =
        fields.filter(
            function (field) {

                return field !== "";

            }
        ).length;


    const total =
        fields.length;


    const percentage =
        Math.round(
            (completed / total) * 100
        );


    if (completionPercent) {

        completionPercent.textContent =
            percentage + "%";

    }


    if (completionBar) {

        completionBar.style.width =
            percentage + "%";

    }

}


// ==========================================
// LIVE NAME PREVIEW
// ==========================================

teacherName.addEventListener(
    "input",
    function () {

        previewName.textContent =
            teacherName.value.trim() ||
            "Teacher";

        updateProfileCompletion();

    }
);


// ==========================================
// LIVE PROFILE PREVIEW
// ==========================================

institution.addEventListener(
    "input",
    function () {

        if (previewInstitution) {

            previewInstitution.textContent =
                institution.value.trim() ||
                "Not added";

        }

        updateProfileCompletion();

    }
);


subject.addEventListener(
    "input",
    function () {

        if (previewSubject) {

            previewSubject.textContent =
                subject.value.trim() ||
                "Not added";

        }

        updateProfileCompletion();

    }
);


area.addEventListener(
    "input",
    function () {

        if (previewArea) {

            previewArea.textContent =
                area.value.trim() ||
                "Not added";

        }

        updateProfileCompletion();

    }
);


experience.addEventListener(
    "input",
    function () {

        if (previewExperience) {

            previewExperience.textContent =
                experience.value.trim() ||
                "Not added";

        }

        updateProfileCompletion();

    }
);


// ==========================================
// OTHER INPUTS
// ==========================================

teacherType.addEventListener(
    "change",
    updateProfileCompletion
);

phone.addEventListener(
    "input",
    updateProfileCompletion
);

whatsapp.addEventListener(
    "input",
    updateProfileCompletion
);

telegram.addEventListener(
    "input",
    updateProfileCompletion
);

about.addEventListener(
    "input",
    updateProfileCompletion
);


// ==========================================
// SAVE PROFILE
// ==========================================

teacherProfileForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // ==================================
        // GET LATEST USERS
        // ==================================

        users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];


        // ==================================
        // FIND TEACHER AGAIN
        // ==================================

        teacherIndex =
            users.findIndex(
                function (user) {

                    return (
                        user.email ===
                        currentUser.email
                    );

                }
            );


        if (teacherIndex === -1) {

            alert(
                "Teacher account not found."
            );

            return;

        }


        // ==================================
        // VALIDATE NAME
        // ==================================

        const name =
            teacherName.value.trim();


        if (!name) {

            alert(
                "Please enter your full name."
            );

            teacherName.focus();

            return;

        }


        // ==================================
        // UPDATE NAME
        // ==================================

        users[teacherIndex].name =
            name;


        // ==================================
        // SAVE PROFILE
        // ==================================

        users[teacherIndex].profile = {

            teacherType:
                teacherType.value,

            institution:
                institution.value.trim(),

            subject:
                subject.value.trim(),

            experience:
                experience.value.trim(),

            area:
                area.value.trim(),

            phone:
                phone.value.trim(),

            whatsapp:
                whatsapp.value.trim(),

            telegram:
                telegram.value.trim(),

            about:
                about.value.trim(),

            updatedAt:
                new Date().toISOString()

        };


        // ==================================
        // SAVE USERS
        // ==================================

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // ==================================
        // UPDATE CURRENT USER
        // ==================================

        currentUser =
            users[teacherIndex];


        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );


        // ==================================
        // SUCCESS
        // ==================================

        alert(
            "Teacher profile saved successfully! 🎉"
        );


        // ==================================
        // DASHBOARD
        // ==================================

        window.location.href =
            "teacher-dashboard.html";

    }
);


// ==========================================
// INITIAL LOAD
// ==========================================

loadTeacherProfile();
// ==========================================
// DELETE TEACHER ACCOUNT
// ==========================================

const deleteAccountBtn =
    document.getElementById("deleteAccountBtn");

deleteAccountBtn.addEventListener(
    "click",
    function () {

        const confirmDelete = confirm(
            "Are you sure you want to delete your Teacher account?\n\n" +
            "This will permanently remove your account and profile information."
        );

        if (!confirmDelete) {
            return;
        }

        // Get users
        let users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];

        // Get current user
        const currentUser =
            JSON.parse(
                localStorage.getItem("currentUser")
            );

        if (!currentUser) {

            alert("No logged-in account found.");

            window.location.href =
                "login.html";

            return;
        }

        // Remove current teacher account
        users = users.filter(
            function (user) {

                return user.email !==
                    currentUser.email;

            }
        );

        // Save updated users
        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        // Remove logged-in session
        localStorage.removeItem(
            "currentUser"
        );

        // Success
        alert(
            "Your Teacher account has been deleted successfully."
        );

        // Go to home
        window.location.href =
            "index.html";

    }
);