// ========================================
// LEARNLINK REGISTER
// ========================================

const registerForm =
    document.getElementById("registerForm");


registerForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // ========================================
        // GET FORM VALUES
        // ========================================

        const name =
            document
                .getElementById("registerName")
                .value
                .trim();


        const email =
            document
                .getElementById("registerEmail")
                .value
                .trim()
                .toLowerCase();


        const password =
            document
                .getElementById("registerPassword")
                .value;


        const type =
            document
                .getElementById("accountType")
                .value;


        // ========================================
        // CHECK INFORMATION
        // ========================================

        if (
            name === "" ||
            email === "" ||
            password === "" ||
            type === ""
        ) {

            alert(
                "Please fill all information."
            );

            return;
        }


        // ========================================
        // GET EXISTING USERS
        // ========================================

        let users =
            JSON.parse(
                localStorage.getItem("users")
            ) || [];


        // ========================================
        // CHECK DUPLICATE EMAIL
        // ========================================

        const existingUser =
            users.find(
                function (user) {

                    return (
                        user.email === email
                    );

                }
            );


        if (existingUser) {

            alert(
                "An account with this email already exists."
            );

            return;
        }


        // ========================================
        // CREATE PROFILE
        // ========================================

        let profile = {};


        // Student profile
        if (type === "Student") {

            profile = {

                about: "",
                subject: "",
                area: "",
                institution: "",
                level: "",
                phone: ""

            };

        }


        // Teacher profile
        else if (type === "Teacher") {

            profile = {

                about: "",
                subject: "",
                area: "",
                experience: "",
                level: "",
                method: "",
                phone: "",
                whatsapp: "",
                telegram: ""

            };

        }


        // Skill Learner profile
        else if (
            type === "Skill Learner" ||
            type === "SkillLearner"
        ) {

            profile = {

                about: "",

                skillsTeach: "",

                skillsLearn: "",

                area: "",

                institution: "",

                level: "",

                phone: "",

                whatsapp: "",

                telegram: ""

            };

        }


        // ========================================
        // CREATE ACCOUNT
        // ========================================

        const newUser = {

            name: name,

            email: email,

            password: password,

            type: type,

            profile: profile

        };


        // ========================================
        // SAVE USER
        // ========================================

        users.push(newUser);


        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // ========================================
        // SUCCESS
        // ========================================

        alert(
            "Account created successfully! 🎉"
        );


        // ========================================
        // GO TO LOGIN
        // ========================================

        window.location.href =
            "login.html";

    }
);
