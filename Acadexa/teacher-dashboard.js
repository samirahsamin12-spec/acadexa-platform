// ==========================================
// LEARNLINK TEACHER DASHBOARD
// ==========================================


// GET CURRENT USER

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
// TEACHER CHECK
// ==========================================

if (
    currentUser &&
    currentUser.type !== "Teacher"
) {

    alert("Teacher account required.");

    window.location.href =
        "login.html";
}


// ==========================================
// GET USERS
// ==========================================

const users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// ==========================================
// FIND TEACHER
// ==========================================

const teacher =
    users.find(
        function(user) {

            return (
                user.email ===
                currentUser.email
            );

        }
    );


// ==========================================
// PROFILE
// ==========================================

const profile =
    teacher?.profile || {};


// ==========================================
// BASIC ELEMENTS
// ==========================================

const teacherName =
    document.getElementById("teacherName");

const sideName =
    document.getElementById("sideName");

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");


// ==========================================
// DISPLAY NAME
// ==========================================

if (teacherName) {

    teacherName.textContent =
        teacher?.name ||
        currentUser.name ||
        "Teacher";

}


if (sideName) {

    sideName.textContent =
        teacher?.name ||
        currentUser.name ||
        "Teacher";

}


if (profileName) {

    profileName.textContent =
        teacher?.name ||
        currentUser.name ||
        "Teacher";

}


if (profileEmail) {

    profileEmail.textContent =
        teacher?.email ||
        currentUser.email ||
        "Email not available";

}


// ==========================================
// PROFILE INFORMATION
// ==========================================

const infoList =
    document.querySelector(".profile-card .info-list");


if (infoList) {

    infoList.innerHTML = `

        <div>

            <span>Account Type</span>

            <strong>
                Teacher
            </strong>

        </div>


        <div>

            <span>Subject</span>

            <strong>
                ${
                    profile.subject ||
                    "Not added"
                }
            </strong>

        </div>


        <div>

            <span>Location</span>

            <strong>
                ${
                    profile.area ||
                    "Not added"
                }
            </strong>

        </div>


        <div>

            <span>Institution</span>

            <strong>
                ${
                    profile.institution ||
                    "Not added"
                }
            </strong>

        </div>


        <div>

            <span>WhatsApp</span>

            <strong>
                ${
                    profile.whatsapp ||
                    "Not added"
                }
            </strong>

        </div>


        <div>

            <span>Experience</span>

            <strong>
                ${
                    profile.experience ||
                    "Not added"
                }
            </strong>

        </div>

    `;

}


// ==========================================
// PROFILE COMPLETION
// ==========================================

let completedFields = 0;

const profileFields = [

    profile.teacherType,
    profile.institution,
    profile.subject,
    profile.experience,
    profile.area,
    profile.phone,
    profile.whatsapp,
    profile.telegram,
    profile.about

];


profileFields.forEach(
    function(field) {

        if (
            field &&
            field.trim() !== ""
        ) {

            completedFields++;

        }

    }
);


const completion =
    Math.round(
        (completedFields /
        profileFields.length) * 100
    );


// ==========================================
// UPDATE PROFILE BANNER
// ==========================================

const bannerTitle =
    document.querySelector(
        ".profile-banner h2"
    );


const bannerDescription =
    document.querySelector(
        ".profile-banner p:last-child"
    );


if (bannerTitle) {

    if (completion === 100) {

        bannerTitle.textContent =
            "Your profile is complete 🎉";

    } else {

        bannerTitle.textContent =
            "Complete your profile";

    }

}


if (bannerDescription) {

    bannerDescription.textContent =
        `Your teacher profile is ${completion}% complete.`;

}


// ==========================================
// SUBJECT STAT
// ==========================================

const subjectStat =
    document.querySelector(
        ".stats-grid .stat-card:nth-child(2) h2"
    );


if (subjectStat) {

    if (profile.subject) {

        const subjects =
            profile.subject
                .split(",")
                .filter(Boolean);

        subjectStat.textContent =
            subjects.length;

    } else {

        subjectStat.textContent =
            "0";

    }

}


// ==========================================
// EDIT BUTTON
// ==========================================

const editButton =
    document.querySelector(
        ".edit-button"
    );


if (editButton) {

    editButton.addEventListener(
        "click",
        function() {

            window.location.href =
                "teacher-profile.html";

        }
    );

}


// ==========================================
// LOGOUT
// ==========================================

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function() {

            localStorage.removeItem(
                "currentUser"
            );

            window.location.href =
                "login.html";

        }
    );

}
