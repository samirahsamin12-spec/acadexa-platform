// =====================================
// LEARNLINK - TEACHER PROFILE VIEW
// =====================================


// Get selected teacher email

const selectedTeacherEmail =
    localStorage.getItem(
        "selectedTeacher"
    );


// Get all users

const users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// Find teacher

const teacher =
    users.find(
        function (user) {

            return (
                user.email ===
                selectedTeacherEmail
            );

        }
    );


// =====================================
// CHECK TEACHER
// =====================================

if (!teacher) {

    alert(
        "Teacher profile not found."
    );

    window.location.href =
        "teacher-list.html";

}


// =====================================
// GET PROFILE
// =====================================

const profile =
    teacher.profile || {};


// =====================================
// GET HTML ELEMENTS
// =====================================

const teacherName =
    document.getElementById(
        "teacherName"
    );

const teacherSubject =
    document.getElementById(
        "teacherSubject"
    );

const teacherArea =
    document.getElementById(
        "teacherArea"
    );

const teacherAbout =
    document.getElementById(
        "teacherAbout"
    );

const infoSubject =
    document.getElementById(
        "infoSubject"
    );

const infoArea =
    document.getElementById(
        "infoArea"
    );

const infoExperience =
    document.getElementById(
        "infoExperience"
    );

const infoMethod =
    document.getElementById(
        "infoMethod"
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

const contactButton =
    document.getElementById(
        "contactButton"
    );


// =====================================
// DISPLAY TEACHER
// =====================================


// Name

teacherName.textContent =
    teacher.name ||
    "Teacher";


// Subject

teacherSubject.textContent =
    profile.subject ||
    "Professional Teacher";


// Area

teacherArea.textContent =
    "📍 " +
    (
        profile.area ||
        "Area not specified"
    );


// About

teacherAbout.textContent =
    profile.about ||
    "This teacher has not added an introduction yet.";


// Subject

infoSubject.textContent =
    profile.subject ||
    "Not specified";


// Area

infoArea.textContent =
    profile.area ||
    "Not specified";


// Experience

infoExperience.textContent =
    profile.experience ||
    "Not specified";


// Teaching method

infoMethod.textContent =
    profile.method ||
    "Flexible";


// Phone

teacherPhone.textContent =
    profile.phone ||
    "Not provided";


// WhatsApp

teacherWhatsapp.textContent =
    profile.whatsapp ||
    "Not provided";


// Telegram

teacherTelegram.textContent =
    profile.telegram ||
    "Not provided";



// =====================================
// CONTACT BUTTON
// =====================================

contactButton.addEventListener(
    "click",
    function () {

        if (
            profile.phone
        ) {

            window.location.href =
                "tel:" +
                profile.phone;

        } else {

            alert(
                "This teacher has not provided a phone number yet."
            );

        }

    }
);