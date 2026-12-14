// =====================================
// LEARNLINK SKILL PROFILE
// =====================================


// =====================================
// GET CURRENT USER
// =====================================

let currentUser =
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
// SKILL ACCOUNT CHECK
// =====================================

if (
    currentUser &&
    currentUser.type !== "Skill Learner" &&
    currentUser.type !== "SkillLearner"
) {

    alert(
        "Only Skill Learners can access this profile."
    );

    window.location.href =
        "login.html";
}


// =====================================
// GET USERS
// =====================================

let users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// =====================================
// GET PROFILE
// =====================================

if (!currentUser.profile) {
    currentUser.profile = {};
}

const profile =
    currentUser.profile;


// =====================================
// GET ELEMENTS
// =====================================

const form =
    document.getElementById(
        "skillProfileForm"
    );

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const institutionInput =
    document.getElementById("institution");

const levelInput =
    document.getElementById("level");

const areaInput =
    document.getElementById("area");

const phoneInput =
    document.getElementById("phone");

const skillsTeachInput =
    document.getElementById("skillsTeach");

const skillsLearnInput =
    document.getElementById("skillsLearn");

const aboutInput =
    document.getElementById("about");

const whatsappInput =
    document.getElementById("whatsapp");

const telegramInput =
    document.getElementById("telegram");


// =====================================
// HEADER ELEMENTS
// =====================================

const miniName =
    document.getElementById("miniName");

const topName =
    document.getElementById("topName");

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const profileArea =
    document.getElementById("profileArea");

const miniAvatar =
    document.getElementById("miniAvatar");

const topAvatar =
    document.getElementById("topAvatar");

const bigAvatar =
    document.getElementById("bigAvatar");


// =====================================
// LOAD PROFILE
// =====================================

nameInput.value =
    currentUser.name || "";

emailInput.value =
    currentUser.email || "";

institutionInput.value =
    profile.institution || "";

levelInput.value =
    profile.level || "";

areaInput.value =
    profile.area || "";

phoneInput.value =
    profile.phone || "";

skillsTeachInput.value =
    profile.skillsTeach ||
    profile.teachSkills ||
    "";

skillsLearnInput.value =
    profile.skillsLearn ||
    profile.learnSkills ||
    "";

aboutInput.value =
    profile.about || "";

whatsappInput.value =
    profile.whatsapp || "";

telegramInput.value =
    profile.telegram || "";


// =====================================
// UPDATE HEADER
// =====================================

function updateHeader() {

    const name =
        currentUser.name ||
        "Skill Learner";

    const firstLetter =
        name
            .charAt(0)
            .toUpperCase();

    miniName.textContent =
        name;

    topName.textContent =
        name;

    profileName.textContent =
        name;

    profileEmail.textContent =
        currentUser.email ||
        "";

    profileArea.textContent =
        profile.area ||
        "Location not added";

    miniAvatar.textContent =
        firstLetter;

    topAvatar.textContent =
        firstLetter;

    bigAvatar.textContent =
        firstLetter;
}

updateHeader();


// =====================================
// SKILL ARRAY
// =====================================

function getSkills(value) {

    if (!value) {
        return [];
    }

    return value
        .split(",")
        .map(
            skill =>
                skill.trim()
        )
        .filter(Boolean);

}


// =====================================
// PROFILE COMPLETION
// =====================================

function updateCompletion() {

    const fields = [

        profile.institution,

        profile.level,

        profile.area,

        profile.phone,

        profile.skillsTeach,

        profile.skillsLearn,

        profile.about

    ];

    const completed =
        fields.filter(
            value =>
                value &&
                String(value).trim() !== ""
        ).length;


    const percentage =
        Math.round(
            (
                completed /
                fields.length
            ) * 100
        );


    document.getElementById(
        "completionText"
    ).textContent =
        percentage + "%";


    document.getElementById(
        "progressBar"
    ).style.width =
        percentage + "%";
}


// =====================================
// SKILL PREVIEW
// =====================================

function updateSkillPreview() {

    const teach =
        getSkills(
            skillsTeachInput.value
        );

    const learn =
        getSkills(
            skillsLearnInput.value
        );


    const teachPreview =
        document.getElementById(
            "teachPreview"
        );

    const learnPreview =
        document.getElementById(
            "learnPreview"
        );


    teachPreview.innerHTML = "";

    learnPreview.innerHTML = "";


    if (teach.length === 0) {

        teachPreview.innerHTML =
            "<span>No skills added</span>";

    }

    else {

        teach.forEach(
            function (skill) {

                const tag =
                    document.createElement(
                        "span"
                    );

                tag.textContent =
                    skill;

                teachPreview.appendChild(
                    tag
                );

            }
        );

    }


    if (learn.length === 0) {

        learnPreview.innerHTML =
            "<span>No skills added</span>";

    }

    else {

        learn.forEach(
            function (skill) {

                const tag =
                    document.createElement(
                        "span"
                    );

                tag.textContent =
                    skill;

                learnPreview.appendChild(
                    tag
                );

            }
        );

    }

}


// =====================================
// LIVE PREVIEW
// =====================================

skillsTeachInput.addEventListener(
    "input",
    updateSkillPreview
);

skillsLearnInput.addEventListener(
    "input",
    updateSkillPreview
);

areaInput.addEventListener(
    "input",
    function () {

        profileArea.textContent =
            areaInput.value ||
            "Location not added";

    }
);


// =====================================
// SAVE PROFILE
// =====================================

form.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Update profile

        currentUser.profile = {

            institution:
                institutionInput.value.trim(),

            level:
                levelInput.value,

            area:
                areaInput.value.trim(),

            phone:
                phoneInput.value.trim(),

            skillsTeach:
                skillsTeachInput.value.trim(),

            skillsLearn:
                skillsLearnInput.value.trim(),

            about:
                aboutInput.value.trim(),

            whatsapp:
                whatsappInput.value.trim(),

            telegram:
                telegramInput.value.trim()

        };


        // =================================
        // UPDATE USERS ARRAY
        // =================================

        const userIndex =
            users.findIndex(
                user =>
                    user.email ===
                    currentUser.email
            );


        if (userIndex !== -1) {

            users[userIndex] =
                currentUser;

        }


        // =================================
        // SAVE USERS
        // =================================

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // =================================
        // SAVE CURRENT USER
        // =================================

        localStorage.setItem(
            "currentUser",
            JSON.stringify(
                currentUser
            )
        );


        updateHeader();

        updateCompletion();

        updateSkillPreview();


        alert(
            "Profile saved successfully! ✨"
        );

    }
);


// =====================================
// DELETE ACCOUNT
// =====================================

const deleteBtn =
    document.getElementById(
        "deleteBtn"
    );


deleteBtn.addEventListener(
    "click",
    function () {

        const confirmDelete =
            confirm(
                "Are you sure you want to permanently delete your LearnLink account?"
            );


        if (!confirmDelete) {
            return;
        }


        const doubleCheck =
            confirm(
                "This will delete your account and profile permanently. Continue?"
            );


        if (!doubleCheck) {
            return;
        }


        // Remove user

        users =
            users.filter(
                user =>
                    user.email !==
                    currentUser.email
            );


        // Save users

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // Remove login

        localStorage.removeItem(
            "currentUser"
        );


        alert(
            "Your LearnLink account has been deleted."
        );


        window.location.href =
            "index.html";

    }
);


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


// =====================================
// DARK MODE / LIGHT MODE
// =====================================

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "light-mode"
        );


        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            themeBtn.textContent =
                "☀️";

        }

        else {

            themeBtn.textContent =
                "🌙";

        }

    }
);


// =====================================
// INITIAL
// =====================================

updateCompletion();

updateSkillPreview();