// =====================================
// LEARNLINK - EXCHANGE REQUEST
// =====================================


// Get form elements

const requestForm =
    document.getElementById(
        "exchangeRequestForm"
    );

const requestSuccess =
    document.getElementById(
        "requestSuccess"
    );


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
// GET TARGET USER
// =====================================

const targetEmail =
    localStorage.getItem(
        "exchangeWith"
    );


// =====================================
// GET ALL USERS
// =====================================

const users =
    JSON.parse(
        localStorage.getItem(
            "users"
        )
    ) || [];


// Find target user

const targetUser =
    users.find(
        function (user) {

            return (
                user.email ===
                targetEmail
            );

        }
    );


// =====================================
// CHECK LOGIN / TARGET
// =====================================

if (!currentUser) {

    alert(
        "Please login first."
    );

    window.location.href =
        "login.html";

}


if (!targetUser) {

    alert(
        "The selected user could not be found."
    );

    window.location.href =
        "skill-list.html";

}


// =====================================
// SHOW TARGET USER
// =====================================

if (targetUser) {

    document.getElementById(
        "targetUserName"
    ).textContent =
        targetUser.name ||
        "LearnLink Member";


    const targetSkills =
        JSON.parse(
            localStorage.getItem(
                "skillExchanges"
            )
        ) || [];


    const targetSkill =
        targetSkills.find(
            function (skill) {

                return (
                    skill.email ===
                    targetEmail
                );

            }
        );


    document.getElementById(
        "targetUserSkill"
    ).textContent =

        targetSkill
            ? "Can teach: " +
              targetSkill.offer
            : "Skill Exchange Member";

}


// =====================================
// SEND REQUEST
// =====================================

requestForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Get form data

        const yourSkill =
            document.getElementById(
                "yourSkill"
            ).value.trim();


        const message =
            document.getElementById(
                "yourMessage"
            ).value.trim();


        // Make sure both users exist

        if (
            !currentUser ||
            !targetUser
        ) {

            alert(
                "Unable to send request."
            );

            return;

        }


        // =================================
        // CREATE REQUEST
        // =================================

        const newRequest = {

            id:
                Date.now(),

            fromEmail:
                currentUser.email,

            fromName:
                currentUser.name,

            toEmail:
                targetUser.email,

            toName:
                targetUser.name,

            offeredSkill:
                yourSkill,

            message:
                message,

            status:
                "Pending",

            createdAt:
                new Date().toISOString()

        };


        // =================================
        // GET OLD REQUESTS
        // =================================

        const oldRequests =
            JSON.parse(
                localStorage.getItem(
                    "exchangeRequests"
                )
            ) || [];


        // =================================
        // SAVE NEW REQUEST
        // =================================

        oldRequests.push(
            newRequest
        );


        localStorage.setItem(

            "exchangeRequests",

            JSON.stringify(
                oldRequests
            )

        );


        // =================================
        // SHOW SUCCESS
        // =================================

        requestSuccess.style.display =
            "block";


        requestForm.reset();


        // Remove selected target

        localStorage.removeItem(
            "exchangeWith"
        );


        // Go back after 1.5 seconds

        setTimeout(
            function () {

                window.location.href =
                    "skill-list.html";

            },
            1500
        );

    }
);