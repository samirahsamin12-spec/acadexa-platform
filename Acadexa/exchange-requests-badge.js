// =====================================
// LEARNLINK - EXCHANGE REQUEST BADGE
// =====================================


// Get current user

const currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


// If nobody is logged in

if (currentUser) {

    // Get all requests

    const requests =
        JSON.parse(
            localStorage.getItem(
                "exchangeRequests"
            )
        ) || [];


    // Count pending requests
    // received by current user

    const pendingRequests =
        requests.filter(
            function (request) {

                return (
                    request.toEmail ===
                    currentUser.email
                    &&
                    request.status ===
                    "Pending"
                );

            }
        ).length;


    // Find badge

    const badge =
        document.getElementById(
            "exchangeRequestBadge"
        );


    // Show badge

    if (badge) {

        badge.textContent =
            pendingRequests;


        if (pendingRequests > 0) {

            badge.style.display =
                "inline-flex";

        } else {

            badge.style.display =
                "none";

        }

    }

}