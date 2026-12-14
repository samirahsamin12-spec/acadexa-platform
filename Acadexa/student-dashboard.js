// =====================================
// LEARNLINK STUDENT DASHBOARD
// =====================================


// Get logged in user

const currentUser =
    JSON.parse(
        localStorage.getItem("currentUser")
    );


// =====================================
// CHECK LOGIN
// =====================================

if (
    !currentUser ||
    currentUser.type !== "Student"
) {

    window.location.href =
        "login.html";

}



// =====================================
// USER INFORMATION
// =====================================

document.getElementById(
    "sidebarName"
).textContent =
    currentUser.name;


document.getElementById(
    "welcomeTitle"
).textContent =
    "Welcome back, " +
    currentUser.name + "!";



// =====================================
// GET ALL USERS
// =====================================

const users =
    JSON.parse(
        localStorage.getItem("users")
    ) || [];


// Count teachers

const teachers =
    users.filter(
        function (user) {

            return user.type === "Teacher";

        }
    );


// Count students

const students =
    users.filter(
        function (user) {

            return user.type === "Student";

        }
    );


// Show counts

document.getElementById(
    "teacherCount"
).textContent =
    teachers.length;


document.getElementById(
    "studentCount"
).textContent =
    students.length;



// =====================================
// STUDENT PROFILE
// =====================================

const student =
    users.find(
        function (user) {

            return (
                user.email ===
                currentUser.email
            );

        }
    );



if (
    student &&
    student.profile
) {

    document.getElementById(
        "profileStatus"
    ).textContent =
        "Complete";


    document.getElementById(
        "subjectName"
    ).textContent =
        student.profile.subject ||
        "Not Set";

}

else {

    document.getElementById(
        "profileStatus"
    ).textContent =
        "Incomplete";

}



// =====================================
// LOGOUT
// =====================================

document.getElementById(
    "logoutButton"
).addEventListener(
    "click",
    function () {


        localStorage.removeItem(
            "currentUser"
        );


        window.location.href =
            "login.html";

    }
);
// ============================================
// STUDENT REQUESTS
// ============================================

function loadMyRequests() {

    const requestSection =
        document.getElementById(
            "studentRequestsList"
        );


    if (!requestSection) {

        return;

    }


    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "currentUser"
            )
        );


    if (!currentUser) {

        return;

    }


    // Get all teacher requests

    const requests =
        JSON.parse(
            localStorage.getItem(
                "teacherRequests"
            )
        ) || [];


    // Only this student's requests

    const myRequests =
        requests.filter(
            function (request) {

                return (
                    request.studentEmail ===
                    currentUser.email
                );

            }
        );


    // ========================================
    // NO REQUEST
    // ========================================

    if (myRequests.length === 0) {

        requestSection.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    📩
                </div>

                <h3>
                    No requests yet
                </h3>

                <p>
                    Find a teacher and
                    send a request.
                </p>

            </div>

        `;

        return;

    }


    // ========================================
    // DISPLAY REQUESTS
    // ========================================

    requestSection.innerHTML = `

        <div class="student-request-list">

            ${
                myRequests.map(
                    function (request) {

                        return `

                            <div
                                class="student-request-card">


                                <div
                                    class="student-request-info">


                                    <div
                                        class="request-avatar">

                                        👨‍🏫

                                    </div>


                                    <div>

                                        <h3>
                                            ${
                                                request.teacherName ||
                                                "Teacher"
                                            }
                                        </h3>


                                        <p>
                                            📚
                                            ${
                                                request.subject ||
                                                "Subject"
                                            }
                                        </p>


                                        <span>
                                            📧
                                            ${
                                                request.teacherEmail
                                            }
                                        </span>


                                        <small>
                                            ${
                                                request.date ||
                                                ""
                                            }
                                        </small>

                                    </div>

                                </div>


                                <div
                                    class="request-status">


                                    <span
                                        class="status-${request.status.toLowerCase()}">

                                        ${
                                            request.status
                                        }

                                    </span>


                                </div>


                            </div>

                        `;

                    }
                ).join("")
            }

        </div>

    `;

}


// ============================================
// INITIAL LOAD
// ============================================

loadMyRequests();