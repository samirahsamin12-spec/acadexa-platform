// =====================================
// LEARNLINK STUDENT LIST
// =====================================


// =====================================
// GET ELEMENTS
// =====================================

const studentList =
    document.getElementById(
        "studentList"
    );

const searchInput =
    document.getElementById(
        "searchInput"
    );

const subjectFilter =
    document.getElementById(
        "subjectFilter"
    );

const areaFilter =
    document.getElementById(
        "areaFilter"
    );

const clearButton =
    document.getElementById(
        "clearButton"
    );

const resultCount =
    document.getElementById(
        "resultCount"
    );

const noResults =
    document.getElementById(
        "noResults"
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
// GET STUDENTS
// =====================================

const students =
    users.filter(
        function (user) {

            return (
                user.type === "Student" &&
                user.profile
            );

        }
    );


// =====================================
// DISPLAY STUDENTS
// =====================================

function displayStudents(list) {

    studentList.innerHTML = "";


    // =================================
    // UPDATE COUNT
    // =================================

    resultCount.textContent =
        list.length +
        (
            list.length === 1
                ? " Student"
                : " Students"
        );


    // =================================
    // NO STUDENTS
    // =================================

    if (list.length === 0) {

        noResults.style.display =
            "block";

        return;

    }


    noResults.style.display =
        "none";


    // =================================
    // CREATE STUDENT CARDS
    // =================================

    list.forEach(
        function (student) {

            const profile =
                student.profile || {};


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "student-card";


            card.innerHTML = `

                <div class="student-top">

                    <div class="student-avatar">
                        🎓
                    </div>


                    <div class="student-info">

                        <h3>
                            ${student.name || "Student"}
                        </h3>


                        <span>

                            ${
                                profile.subject ||
                                "Student"
                            }

                        </span>

                    </div>

                </div>


                <p class="student-description">

                    ${
                        profile.about ||
                        "Student looking to learn and grow with LearnLink."
                    }

                </p>


                <div class="student-details">


                    <div class="detail">

                        <span>
                            📍
                        </span>

                        ${
                            profile.area ||
                            "Area not specified"
                        }

                    </div>


                    <div class="detail">

                        <span>
                            📚
                        </span>

                        ${
                            profile.subject ||
                            "Subject not specified"
                        }

                    </div>


                    <div class="detail">

                        <span>
                            🎓
                        </span>

                        ${
                            profile.institution ||
                            "Institution not specified"
                        }

                    </div>


                </div>


                <div class="student-bottom">

                    <span class="student-level">

                        ${
                            profile.level ||
                            "Student"
                        }

                    </span>


                    <a
                        href="#"
                        class="view-student"
                        data-email="${student.email}">

                        View Profile →

                    </a>

                </div>

            `;


            studentList.appendChild(
                card
            );

        }
    );


    // =================================
    // VIEW PROFILE EVENTS
    // =================================

    document
        .querySelectorAll(
            ".view-student"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();


                        const email =
                            button.dataset.email;


                        localStorage.setItem(
                            "selectedStudent",
                            email
                        );


                        window.location.href =
                            "student-profile-view.html";

                    }
                );

            }
        );

}


// =====================================
// FILTER STUDENTS
// =====================================

function filterStudents() {

    const search =
        searchInput.value
            .trim()
            .toLowerCase();


    const subject =
        subjectFilter.value
            .trim()
            .toLowerCase();


    const area =
        areaFilter.value
            .trim()
            .toLowerCase();


    const filtered =
        students.filter(
            function (student) {

                const profile =
                    student.profile || {};


                const name =
                    (
                        student.name ||
                        ""
                    ).toLowerCase();


                const studentSubject =
                    (
                        profile.subject ||
                        ""
                    ).toLowerCase();


                const studentArea =
                    (
                        profile.area ||
                        ""
                    ).toLowerCase();


                const institution =
                    (
                        profile.institution ||
                        ""
                    ).toLowerCase();


                // =================================
                // SEARCH
                // =================================

                const matchesSearch =
                    !search ||

                    name.includes(
                        search
                    ) ||

                    studentSubject.includes(
                        search
                    ) ||

                    institution.includes(
                        search
                    );


                // =================================
                // SUBJECT
                // =================================

                const matchesSubject =
                    !subject ||

                    studentSubject.includes(
                        subject
                    );


                // =================================
                // AREA
                // =================================

                const matchesArea =
                    !area ||

                    studentArea.includes(
                        area
                    );


                return (
                    matchesSearch &&
                    matchesSubject &&
                    matchesArea
                );

            }
        );


    displayStudents(
        filtered
    );

}


// =====================================
// SEARCH EVENT
// =====================================

searchInput.addEventListener(
    "input",
    filterStudents
);


// =====================================
// SUBJECT EVENT
// =====================================

subjectFilter.addEventListener(
    "input",
    filterStudents
);


// =====================================
// AREA EVENT
// =====================================

areaFilter.addEventListener(
    "input",
    filterStudents
);


// =====================================
// CLEAR BUTTON
// =====================================

clearButton.addEventListener(
    "click",
    function () {

        searchInput.value = "";

        subjectFilter.value = "";

        areaFilter.value = "";


        displayStudents(
            students
        );

    }
);


// =====================================
// INITIAL DISPLAY
// =====================================

displayStudents(
    students
);
