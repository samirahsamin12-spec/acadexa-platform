// =====================================
// LEARNLINK - DELETE ACCOUNT
// =====================================


// =====================================
// GET DELETE BUTTON
// =====================================

const deleteAccountButton =
    document.getElementById(
        "deleteAccountButton"
    );


// =====================================
// DELETE ACCOUNT
// =====================================

if (deleteAccountButton) {

    deleteAccountButton.addEventListener(
        "click",
        function () {

            // -----------------------------
            // GET CURRENT USER
            // -----------------------------

            const currentUser =
                JSON.parse(
                    localStorage.getItem(
                        "currentUser"
                    )
                );


            // -----------------------------
            // CHECK LOGIN
            // -----------------------------

            if (!currentUser) {

                alert(
                    "Please login first."
                );

                window.location.href =
                    "login.html";

                return;
            }


            // -----------------------------
            // FIRST CONFIRMATION
            // -----------------------------

            const firstConfirm =
                confirm(
                    "Are you sure you want to delete your account?\n\nYour profile and account data will be removed."
                );


            if (!firstConfirm) {

                return;

            }


            // -----------------------------
            // SECOND CONFIRMATION
            // -----------------------------

            const secondConfirm =
                confirm(
                    "This action cannot be undone.\n\nDo you really want to permanently delete your account?"
                );


            if (!secondConfirm) {

                return;

            }


            // =================================
            // GET ALL USERS
            // =================================

            let users =
                JSON.parse(
                    localStorage.getItem(
                        "users"
                    )
                ) || [];


            // =================================
            // REMOVE USER
            // =================================

            users =
                users.filter(
                    function (user) {

                        return (
                            user.email !==
                            currentUser.email
                        );

                    }
                );


            localStorage.setItem(
                "users",
                JSON.stringify(
                    users
                )
            );


            // =================================
            // REMOVE STUDENT DATA
            // =================================

            let students =
                JSON.parse(
                    localStorage.getItem(
                        "students"
                    )
                ) || [];


            students =
                students.filter(
                    function (student) {

                        return (
                            student.email !==
                            currentUser.email
                        );

                    }
                );


            localStorage.setItem(
                "students",
                JSON.stringify(
                    students
                )
            );


            // =================================
            // REMOVE TEACHER SUBJECTS
            // =================================

            let teacherSubjects =
                JSON.parse(
                    localStorage.getItem(
                        "teacherSubjects"
                    )
                ) || [];


            teacherSubjects =
                teacherSubjects.filter(
                    function (item) {

                        return (
                            item.email !==
                            currentUser.email
                        );

                    }
                );


            localStorage.setItem(
                "teacherSubjects",
                JSON.stringify(
                    teacherSubjects
                )
            );


            // =================================
            // REMOVE TEACHER REQUESTS
            // =================================

            let teacherRequests =
                JSON.parse(
                    localStorage.getItem(
                        "teacherRequests"
                    )
                ) || [];


            teacherRequests =
                teacherRequests.filter(
                    function (request) {

                        return (

                            request.studentEmail !==
                                currentUser.email &&

                            request.teacherEmail !==
                                currentUser.email

                        );

                    }
                );


            localStorage.setItem(
                "teacherRequests",
                JSON.stringify(
                    teacherRequests
                )
            );


            // =================================
            // REMOVE SELECTED PROFILE
            // =================================

            localStorage.removeItem(
                "selectedTeacher"
            );

            localStorage.removeItem(
                "selectedStudent"
            );


            // =================================
            // REMOVE CURRENT LOGIN
            // =================================

            localStorage.removeItem(
                "currentUser"
            );


            // =================================
            // SUCCESS MESSAGE
            // =================================

            alert(
                "Your LearnLink account has been deleted successfully. 🗑️"
            );


            // =================================
            // GO HOME
            // =================================

            window.location.href =
                "index.html";

        }
    );

}