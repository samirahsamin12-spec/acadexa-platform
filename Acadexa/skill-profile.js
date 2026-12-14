// =====================================
// LEARNLINK - SKILL PROFILE
// =====================================


// =====================================
// GET CURRENT USER
// =====================================

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "currentUser"
        )
    );


// =====================================
// LOGIN CHECK
// =====================================

if (
    !currentUser ||
    currentUser.type !== "Skill Learner"
) {

    window.location.href =
        "login.html";
}


// =====================================
// GET ELEMENTS
// =====================================

const sidebarName =
    document.getElementById(
        "sidebarName"
    );

const profileName =
    document.getElementById(
        "profileName"
    );

const profileEmail =
    document.getElementById(
        "profileEmail"
    );

const nameInput =
    document.getElementById(
        "nameInput"
    );

const emailInput =
    document.getElementById(
        "emailInput"
    );

const institutionInput =
    document.getElementById(
        "institutionInput"
    );

const areaInput =
    document.getElementById(
        "areaInput"
    );

const learnSkillInput =
    document.getElementById(
        "learnSkillInput"
    );

const teachSkillInput =
    document.getElementById(
        "teachSkillInput"
    );

const experienceInput =
    document.getElementById(
        "experienceInput"
    );

const aboutInput =
    document.getElementById(
        "aboutInput"
    );

const profileForm =
    document.getElementById(
        "skillProfileForm"
    );


// =====================================
// DISPLAY CURRENT USER
// =====================================

if (currentUser) {

    if (sidebarName) {

        sidebarName.textContent =
            currentUser.name;

    }


    if (profileName) {

        profileName.textContent =
            currentUser.name;

    }


    if (profileEmail) {

        profileEmail.textContent =
            currentUser.email;

    }


    if (nameInput) {

        nameInput.value =
            currentUser.name || "";

    }


    if (emailInput) {

        emailInput.value =
            currentUser.email || "";

    }

}


// =====================================
// LOAD PROFILE
// =====================================

function loadSkillProfile() {

    if (!currentUser) {

        return;

    }


    let users =
        JSON.parse(
            localStorage.getItem(
                "users"
            )
        ) || [];


    const user =
        users.find(
            function (item) {

                return (
                    item.email ===
                    currentUser.email
                );

            }
        );


    if (
        !user ||
        !user.profile
    ) {

        return;

    }


    const profile =
        user.profile;


    institutionInput.value =
        profile.institution || "";


    areaInput.value =
        profile.area || "";


    learnSkillInput.value =
        profile.learnSkill || "";


    teachSkillInput.value =
        profile.teachSkill || "";


    experienceInput.value =
        profile.experience || "";


    aboutInput.value =
        profile.about || "";

}


// =====================================
// SAVE PROFILE
// =====================================

if (profileForm) {

    profileForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            if (!currentUser) {

                alert(
                    "Please login first."
                );

                window.location.href =
                    "login.html";

                return;

            }


            // Get users

            let users =
                JSON.parse(
                    localStorage.getItem(
                        "users"
                    )
                ) || [];


            // Find current user

            const userIndex =
                users.findIndex(
                    function (user) {

                        return (
                            user.email ===
                            currentUser.email
                        );

                    }
                );


            if (userIndex === -1) {

                alert(
                    "User account not found."
                );

                return;

            }


            // Update name

            users[userIndex].name =
                nameInput.value.trim();


            // Create profile

            users[userIndex].profile = {

                institution:
                    institutionInput.value.trim(),

                area:
                    areaInput.value.trim(),

                learnSkill:
                    learnSkillInput.value.trim(),

                teachSkill:
                    teachSkillInput.value.trim(),

                experience:
                    experienceInput.value,

                about:
                    aboutInput.value.trim()

            };


            // Save users

            localStorage.setItem(

                "users",

                JSON.stringify(
                    users
                )

            );


            // Update current user

            const updatedUser = {

                ...currentUser,

                name:
                    nameInput.value.trim(),

                profile:
                    users[userIndex].profile

            };


            localStorage.setItem(

                "currentUser",

                JSON.stringify(
                    updatedUser
                )

            );


            // Update UI

            if (sidebarName) {

                sidebarName.textContent =
                    updatedUser.name;

            }


            if (profileName) {

                profileName.textContent =
                    updatedUser.name;

            }


            alert(
                "Profile saved successfully! 🎉"
            );

        }
    );

}


// =====================================
// LOGOUT
// =====================================

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "currentUser"
            );


            window.location.href =
                "login.html";

        }
    );

}


// =====================================
// INITIAL LOAD
// =====================================

loadSkillProfile();