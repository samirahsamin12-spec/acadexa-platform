// =====================================
// LEARNLINK - CREATE SKILL EXCHANGE
// =====================================


// Get form

const skillExchangeForm =
    document.getElementById(
        "skillExchangeForm"
    );


// Get success message

const successMessage =
    document.getElementById(
        "successMessage"
    );


// =====================================
// FORM SUBMIT
// =====================================

skillExchangeForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // =================================
        // CHECK LOGIN
        // =================================

        const currentUser =
            JSON.parse(
                localStorage.getItem(
                    "currentUser"
                )
            );


        if (!currentUser) {

            alert(
                "Please login first before publishing a skill exchange."
            );

            window.location.href =
                "login.html";

            return;

        }


        // =================================
        // GET FORM DATA
        // =================================

        const offer =
            document.getElementById(
                "skillOffer"
            ).value.trim();


        const want =
            document.getElementById(
                "skillWant"
            ).value.trim();


        const category =
            document.getElementById(
                "skillCategory"
            ).value;


        const about =
            document.getElementById(
                "skillAbout"
            ).value.trim();



        // =================================
        // CREATE EXCHANGE
        // =================================

        const newExchange = {

            id:
                Date.now(),

            email:
                currentUser.email,

            offer:
                offer,

            want:
                want,

            category:
                category,

            about:
                about,

            createdAt:
                new Date().toISOString()

        };



        // =================================
        // GET OLD EXCHANGES
        // =================================

        const oldExchanges =
            JSON.parse(
                localStorage.getItem(
                    "skillExchanges"
                )
            ) || [];



        // =================================
        // ADD NEW EXCHANGE
        // =================================

        oldExchanges.push(
            newExchange
        );



        // =================================
        // SAVE
        // =================================

        localStorage.setItem(

            "skillExchanges",

            JSON.stringify(
                oldExchanges
            )

        );



        // =================================
        // SUCCESS
        // =================================

        successMessage.style.display =
            "block";


        skillExchangeForm.reset();



        // =================================
        // GO TO LIST
        // =================================

        setTimeout(
            function () {

                window.location.href =
                    "skill-list.html";

            },
            1200
        );

    }
);