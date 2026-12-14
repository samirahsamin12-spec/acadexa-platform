// =====================================
// LEARNLINK - SKILL PROFILE VIEW
// =====================================


// =====================================
// GET SELECTED USER
// =====================================

const selectedEmail =
    localStorage.getItem(
        "selectedSkillUser"
    );


// =====================================
// GET USERS
// =====================================

const users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// =====================================
// FIND USER
// =====================================

const selectedUser =
    users.find(
        function (user) {

            return (
                user.email ===
                selectedEmail
            );

        }
    );


// =====================================
// CHECK USER
// =====================================

if (!selectedUser) {

    alert(
        "Skill profile not found."
    );

    window.location.href =
        "skill-list.html";

}


// =====================================
// GET PROFILE
// =====================================

const profile =
    selectedUser.profile || {};


// =====================================
// GET ELEMENTS
// =====================================

const profileName =
    document.getElementById(
        "profileName"
    );

const profileAvatar =
    document.getElementById(
        "profileAvatar"
    );

const profileSkill =
    document.getElementById(
        "profileSkill"
    );

const profileArea =
    document.getElementById(
        "profileArea"
    );

const profileInstitution =
    document.getElementById(
        "profileInstitution"
    );

const profileAbout =
    document.getElementById(
        "profileAbout"
    );


// =====================================
// DISPLAY NAME
// =====================================

const name =
    selectedUser.name ||
    "Student";


profileName.textContent =
    name;


profileAvatar.textContent =
    name
        .charAt(0)
        .toUpperCase();


// =====================================
// DISPLAY SKILL
// =====================================

profileSkill.textContent =
    profile.skill ||
    profile.subject ||
    "Not specified";


// =====================================
// DISPLAY AREA
// =====================================

profileArea.textContent =
    profile.area ||
    "Not specified";


// =====================================
// DISPLAY INSTITUTION
// =====================================

profileInstitution.textContent =
    profile.institution ||
    "Not specified";


// =====================================
// DISPLAY ABOUT
// =====================================

profileAbout.textContent =
    profile.about ||
    "No information provided.";