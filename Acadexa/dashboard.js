// ========================================
// LEARNLINK STUDENT DASHBOARD
// ========================================


const currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


// ================================
// CHECK LOGIN
// ================================

if (!currentUser) {

    window.location.href =
        "login.html";

}


// ================================
// SHOW USER INFORMATION
// ================================

if (currentUser) {

    const name =
        currentUser.name;


    const firstLetter =
        name
            .charAt(0)
            .toUpperCase();


    const userName =
        document.getElementById(
            "userName"
        );


    const welcomeName =
        document.getElementById(
            "welcomeName"
        );


    const userAvatar =
        document.getElementById(
            "userAvatar"
        );


    if (userName) {

        userName.textContent =
            name;

    }


    if (welcomeName) {

        welcomeName.textContent =
            name;

    }


    if (userAvatar) {

        userAvatar.textContent =
            firstLetter;

    }

}


// ================================
// LOGOUT
// ================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "currentUser"
            );

            window.location.href =
                "index.html";

        }
    );

}


// ================================
// DARK / LIGHT MODE
// ================================

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


const savedTheme =
    localStorage.getItem(
        "learnlink-theme"
    );


if (
    savedTheme === "light"
) {

    document.body.classList.add(
        "light"
    );

    themeBtn.textContent =
        "☀️";

}


if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "light"
            );


            if (
                document.body.classList.contains(
                    "light"
                )
            ) {

                themeBtn.textContent =
                    "☀️";

                localStorage.setItem(
                    "learnlink-theme",
                    "light"
                );

            }

            else {

                themeBtn.textContent =
                    "🌙";

                localStorage.setItem(
                    "learnlink-theme",
                    "dark"
                );

            }

        }
    );

}