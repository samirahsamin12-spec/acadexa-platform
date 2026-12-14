// =====================================
// LEARNLINK STUDENT PROFILE VIEW
// =====================================


// =====================================
// GET CONTAINER
// =====================================

const profileContainer =
    document.getElementById(
        "profileContainer"
    );


// =====================================
// GET SELECTED STUDENT
// =====================================

const selectedEmail =
    localStorage.getItem(
        "selectedStudent"
    );


// =====================================
// GET USERS
// =====================================

const users =
    JSON.parse(
        localStorage.getItem(
            "users"
        )
    ) || [];


// =====================================
// FIND STUDENT
// =====================================

const student =
    users.find(
        function (user) {

            return (
                user.email ===
                selectedEmail &&

                user.type ===
                "Student"
            );

        }
    );


// =====================================
// STUDENT NOT FOUND
// =====================================

if (!student) {

    profileContainer.innerHTML = `

        <div style="text-align:center;">

            <h2>
                Student not found
            </h2>

            <p style="
                color:#64748b;
                margin-top:10px;
            ">

                This student profile
                is no longer available.

            </p>

        </div>

    `;

}


// =====================================
// DISPLAY PROFILE
// =====================================

else {

    const profile =
        student.profile || {};


    profileContainer.innerHTML = `

        <!-- Profile Top -->

        <div class="profile-top">

            <div class="profile-avatar">

                🎓

            </div>


            <div class="profile-info">

                <h1>
                    ${student.name || "Student"}
                </h1>

                <span>

                    ${
                        profile.subject ||
                        "LearnLink Student"
                    }

                </span>

            </div>

        </div>


        <!-- About -->

        <div class="about">

            <h2>
                About
            </h2>

            <p>

                ${
                    profile.about ||
                    "This student is looking to learn, connect and grow with LearnLink."
                }

            </p>

        </div>


        <!-- Details -->

        <div class="details">


            <div class="detail">

                <span>
                    📚 SUBJECT
                </span>

                <strong>

                    ${
                        profile.subject ||
                        "Not specified"
                    }

                </strong>

            </div>


            <div class="detail">

                <span>
                    📍 AREA
                </span>

                <strong>

                    ${
                        profile.area ||
                        "Not specified"
                    }

                </strong>

            </div>


            <div class="detail">

                <span>
                    🎓 INSTITUTION
                </span>

                <strong>

                    ${
                        profile.institution ||
                        "Not specified"
                    }

                </strong>

            </div>


            <div class="detail">

                <span>
                    📖 LEVEL
                </span>

                <strong>

                    ${
                        profile.level ||
                        "Student"
                    }

                </strong>

            </div>


        </div>


        <!-- Contact -->

        <div class="contact-section">

            <h2>
                Contact
            </h2>


            <div class="contact">

                📧 ${student.email}

            </div>


            <div class="contact">

                📱 ${
                    profile.phone ||
                    "Phone not provided"
                }

            </div>

        </div>

    `;

}