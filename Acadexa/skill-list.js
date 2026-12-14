// =====================================
// LEARNLINK SKILL LIST
// =====================================

// =====================================
// GET ELEMENTS
// =====================================

const skillContainer = document.getElementById("skillContainer");
const searchInput = document.getElementById("searchInput");
const skillFilter = document.getElementById("skillFilter");
const areaFilter = document.getElementById("areaFilter");
const clearButton = document.getElementById("clearButton");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");


// =====================================
// CURRENT USER
// =====================================

const currentUser =
    JSON.parse(localStorage.getItem("currentUser")) || null;


// =====================================
// GET USERS
// =====================================

const users =
    JSON.parse(localStorage.getItem("users")) || [];


// =====================================
// GET SKILL LEARNERS
// =====================================

const skillLearners = users.filter(function (user) {

    return (
        (
            user.type === "Skill Learner" ||
            user.type === "SkillLearner"
        ) &&
        user.profile
    );

});


// =====================================
// DISPLAY SKILL LEARNERS
// =====================================

function displaySkillLearners(list) {

    skillContainer.innerHTML = "";

    // Count
    resultCount.textContent =
        list.length +
        (
            list.length === 1
                ? " Skill Partner"
                : " Skill Partners"
        );


    // No results
    if (list.length === 0) {

        noResults.style.display = "block";

        return;
    }


    noResults.style.display = "none";


    // =================================
    // CREATE CARDS
    // =================================

    list.forEach(function (learner) {

        const profile = learner.profile || {};

        const card =
            document.createElement("article");

        card.className = "skill-card";


        card.innerHTML = `

            <div class="skill-top">

                <div class="skill-avatar">
                    💡
                </div>

                <div class="skill-info">

                    <h3>
                        ${learner.name || "Skill Learner"}
                    </h3>

                    <span>
                        Skill Learner
                    </span>

                </div>

            </div>


            <p class="skill-description">

                ${
                    profile.about ||
                    "Looking for a skill exchange partner on LearnLink."
                }

            </p>


            <div class="skill-details">

                <div class="detail">

                    <span>💡</span>

                    <strong>
                        Can Teach:
                    </strong>

                    ${
                        profile.skillsTeach ||
                        profile.teachSkills ||
                        "Not specified"
                    }

                </div>


                <div class="detail">

                    <span>📚</span>

                    <strong>
                        Wants to Learn:
                    </strong>

                    ${
                        profile.skillsLearn ||
                        profile.learnSkills ||
                        "Not specified"
                    }

                </div>


                <div class="detail">

                    <span>📍</span>

                    ${
                        profile.area ||
                        "Area not specified"
                    }

                </div>


                <div class="detail">

                    <span>🎓</span>

                    ${
                        profile.institution ||
                        "Institution not specified"
                    }

                </div>

            </div>


            <div class="skill-bottom">

                <span class="skill-level">

                    ${
                        profile.level ||
                        "Skill Learner"
                    }

                </span>


                <div class="skill-actions">

                    <a
                        href="skill-profile-view.html"
                        class="view-skill-profile"
                        data-email="${learner.email}">

                        View Profile →

                    </a>


                    <button
                        type="button"
                        class="exchange-button"
                        data-email="${learner.email}"
                        data-name="${learner.name || "Skill Learner"}">

                        🔄 Exchange

                    </button>

                </div>

            </div>

        `;


        skillContainer.appendChild(card);

    });


    // =================================
    // VIEW PROFILE EVENTS
    // =================================

    document
        .querySelectorAll(".view-skill-profile")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    const email =
                        button.dataset.email;


                    // Save selected learner
                    localStorage.setItem(
                        "selectedSkillLearner",
                        email
                    );


                    // Open profile
                    window.location.href =
                        "skill-profile-view.html";

                }
            );

        });


    // =================================
    // EXCHANGE BUTTON EVENTS
    // =================================

    document
        .querySelectorAll(".exchange-button")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    sendExchangeRequest(
                        button.dataset.email,
                        button.dataset.name
                    );

                }
            );

        });

}


// =====================================
// SEND EXCHANGE REQUEST
// =====================================

function sendExchangeRequest(
    learnerEmail,
    learnerName
) {

    // Login check
    if (!currentUser) {

        alert("Please login first.");

        window.location.href = "login.html";

        return;
    }


    // Account type check
    if (
        currentUser.type !== "Skill Learner" &&
        currentUser.type !== "SkillLearner"
    ) {

        alert(
            "Only Skill Learners can send exchange requests."
        );

        return;
    }


    // Self request check
    if (
        currentUser.email === learnerEmail
    ) {

        alert(
            "You cannot send a request to yourself."
        );

        return;
    }


    // Get existing requests
    let requests =
        JSON.parse(
            localStorage.getItem(
                "skillExchangeRequests"
            )
        ) || [];


    // Duplicate check
    const duplicate =
        requests.some(function (request) {

            return (
                request.senderEmail === currentUser.email &&
                request.receiverEmail === learnerEmail &&
                request.status === "Pending"
            );

        });


    if (duplicate) {

        alert(
            "You already sent an exchange request to this person."
        );

        return;
    }


    // Create request
    const newRequest = {

        id: Date.now(),

        senderName:
            currentUser.name || "Skill Learner",

        senderEmail:
            currentUser.email,

        receiverName:
            learnerName,

        receiverEmail:
            learnerEmail,

        status:
            "Pending",

        date:
            new Date().toLocaleString()

    };


    // Save request
    requests.push(newRequest);


    localStorage.setItem(
        "skillExchangeRequests",
        JSON.stringify(requests)
    );


    alert(
        "Skill exchange request sent successfully! 🔄"
    );

}


// =====================================
// FILTER SKILL LEARNERS
// =====================================

function filterSkillLearners() {

    const search =
        searchInput.value
            .trim()
            .toLowerCase();


    const skill =
        skillFilter.value
            .trim()
            .toLowerCase();


    const area =
        areaFilter.value
            .trim()
            .toLowerCase();


    const filtered =
        skillLearners.filter(function (learner) {

            const profile =
                learner.profile || {};


            const name =
                (
                    learner.name || ""
                ).toLowerCase();


            const teachSkills =
                (
                    profile.skillsTeach ||
                    profile.teachSkills ||
                    ""
                ).toLowerCase();


            const learnSkills =
                (
                    profile.skillsLearn ||
                    profile.learnSkills ||
                    ""
                ).toLowerCase();


            const learnerArea =
                (
                    profile.area ||
                    ""
                ).toLowerCase();


            const institution =
                (
                    profile.institution ||
                    ""
                ).toLowerCase();


            // Search
            const matchesSearch =
                !search ||
                name.includes(search) ||
                teachSkills.includes(search) ||
                learnSkills.includes(search) ||
                institution.includes(search);


            // Skill
            const matchesSkill =
                !skill ||
                teachSkills.includes(skill) ||
                learnSkills.includes(skill);


            // Area
            const matchesArea =
                !area ||
                learnerArea.includes(area);


            return (
                matchesSearch &&
                matchesSkill &&
                matchesArea
            );

        });


    displaySkillLearners(filtered);

}


// =====================================
// SEARCH EVENTS
// =====================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterSkillLearners
    );

}


if (skillFilter) {

    skillFilter.addEventListener(
        "input",
        filterSkillLearners
    );

}


if (areaFilter) {

    areaFilter.addEventListener(
        "input",
        filterSkillLearners
    );

}


// =====================================
// CLEAR
// =====================================

if (clearButton) {

    clearButton.addEventListener(
        "click",
        function () {

            searchInput.value = "";

            skillFilter.value = "";

            areaFilter.value = "";

            displaySkillLearners(
                skillLearners
            );

        }
    );

}


// =====================================
// INITIAL DISPLAY
// =====================================

displaySkillLearners(
    skillLearners
);