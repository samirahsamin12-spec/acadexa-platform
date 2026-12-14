// =====================================
// LEARNLINK - EXCHANGE REQUESTS
// =====================================


// HTML elements

const requestContainer =
    document.getElementById(
        "requestContainer"
    );

const emptyState =
    document.getElementById(
        "emptyState"
    );

const pendingCount =
    document.getElementById(
        "pendingCount"
    );

const acceptedCount =
    document.getElementById(
        "acceptedCount"
    );

const rejectedCount =
    document.getElementById(
        "rejectedCount"
    );


// =====================================
// CURRENT USER
// =====================================

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "currentUser"
        )
    );


// =====================================
// GET REQUESTS
// =====================================

let requests =
    JSON.parse(
        localStorage.getItem(
            "exchangeRequests"
        )
    ) || [];


// =====================================
// LOGIN CHECK
// =====================================

if (!currentUser) {

    alert(
        "Please login first."
    );

    window.location.href =
        "login.html";

}


// =====================================
// DISPLAY REQUESTS
// =====================================

function displayRequests() {

    requestContainer.innerHTML = "";


    // Only requests sent TO current user

    const myRequests =
        requests.filter(
            function (request) {

                return (
                    request.toEmail ===
                    currentUser.email
                );

            }
        );


    // =================================
    // UPDATE COUNTS
    // =================================

    const pending =
        myRequests.filter(
            request =>
                request.status ===
                "Pending"
        ).length;


    const accepted =
        myRequests.filter(
            request =>
                request.status ===
                "Accepted"
        ).length;


    const rejected =
        myRequests.filter(
            request =>
                request.status ===
                "Rejected"
        ).length;


    pendingCount.textContent =
        pending;

    acceptedCount.textContent =
        accepted;

    rejectedCount.textContent =
        rejected;


    // =================================
    // EMPTY STATE
    // =================================

    if (myRequests.length === 0) {

        emptyState.style.display =
            "block";

        return;

    }


    emptyState.style.display =
        "none";


    // =================================
    // CREATE CARDS
    // =================================

    myRequests.forEach(
        function (request) {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "request-card";


            // Status class

            const statusClass =
                request.status
                    .toLowerCase();


            card.innerHTML = `

                <div class="request-top">


                    <div class="request-user">


                        <div class="request-avatar">

                            👤

                        </div>


                        <div>

                            <h3>

                                ${
                                    request.fromName ||
                                    "LearnLink Member"
                                }

                            </h3>


                            <p>

                                wants to exchange skills with you

                            </p>

                        </div>


                    </div>


                    <span class="status ${statusClass}">

                        ${
                            request.status
                        }

                    </span>


                </div>



                <div class="request-body">


                    <p>

                        <strong>
                            Offered Skill:
                        </strong>

                        ${
                            request.offeredSkill ||
                            "Not specified"
                        }

                    </p>


                    <p>

                        <strong>
                            Message:
                        </strong>

                        ${
                            request.message ||
                            "No message"
                        }

                    </p>


                </div>


                ${
                    request.status ===
                    "Pending"

                    ? `

                        <div class="request-actions">

                            <button
                                class="accept-button"
                                data-id="${request.id}">

                                ✓ Accept

                            </button>


                            <button
                                class="reject-button"
                                data-id="${request.id}">

                                ✕ Reject

                            </button>

                        </div>

                    `

                    : ""

                }

            `;


            requestContainer.appendChild(
                card
            );

        }
    );


    // =================================
    // ACCEPT BUTTONS
    // =================================

    document
        .querySelectorAll(
            ".accept-button"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        updateRequest(
                            button.dataset.id,
                            "Accepted"
                        );

                    }
                );

            }
        );


    // =================================
    // REJECT BUTTONS
    // =================================

    document
        .querySelectorAll(
            ".reject-button"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        updateRequest(
                            button.dataset.id,
                            "Rejected"
                        );

                    }
                );

            }
        );

}



// =====================================
// UPDATE REQUEST
// =====================================

function updateRequest(
    requestId,
    newStatus
) {

    requests =
        requests.map(
            function (request) {

                if (
                    String(request.id) ===
                    String(requestId)
                ) {

                    return {

                        ...request,

                        status:
                            newStatus

                    };

                }


                return request;

            }
        );


    // Save

    localStorage.setItem(

        "exchangeRequests",

        JSON.stringify(
            requests
        )

    );


    // Refresh

    displayRequests();

}



// =====================================
// INITIAL LOAD
// =====================================

displayRequests();