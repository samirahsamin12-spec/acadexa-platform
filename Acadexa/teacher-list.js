// =====================================
// LEARNLINK TEACHER LIST
// =====================================


// =====================================
// GET ELEMENTS
// =====================================

const teacherContainer =
    document.getElementById(
        "teacherContainer"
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
// GET CURRENT USER
// =====================================

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "currentUser"
        )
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
// GET TEACHERS
// =====================================

const teachers =
    users.filter(
        function (user) {

            return (
                user.type === "Teacher" &&
                user.profile
            );

        }
    );


// =====================================
// DISPLAY TEACHERS
// =====================================

function displayTeachers(list) {

    teacherContainer.innerHTML = "";


    // =================================
    // UPDATE COUNT
    // =================================

    resultCount.textContent =
        list.length +
        (
            list.length === 1
                ? " Teacher"
                : " Teachers"
        );


    // =================================
    // NO TEACHERS
    // =================================

    if (list.length === 0) {

        noResults.style.display =
            "block";

        return;

    }


    noResults.style.display =
        "none";


    // =================================
    // CREATE TEACHER CARDS
    // =================================

    list.forEach(
        function (teacher) {

            const profile =
                teacher.profile;


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "teacher-card";


            card.innerHTML = `

                <div class="teacher-top">

                    <div class="teacher-avatar">

                        👨‍🏫

                    </div>


                    <div class="teacher-info">

                        <h3>
                            ${teacher.name}
                        </h3>


                        <span>
                            ${
                                profile.subject ||
                                "Teacher"
                            }
                        </span>

                    </div>


                    <div class="available">

                        ● Available

                    </div>

                </div>



                <p class="teacher-description">

                    ${
                        profile.about ||
                        "Professional teacher available on LearnLink."
                    }

                </p>



                <div class="teacher-details">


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
                            ⭐
                        </span>

                        ${
                            profile.experience ||
                            "Experience not specified"
                        }

                    </div>


                    <div class="detail">

                        <span>
                            🎓
                        </span>

                        ${
                            profile.level ||
                            "All levels"
                        }

                    </div>


                </div>



                <div class="teacher-bottom">

                    <span class="teacher-method">

                        ${
                            profile.method ||
                            "Flexible teaching"
                        }

                    </span>


                    <div class="teacher-actions">

                        <a
                            href="#"
                            class="view-profile"
                            data-email="${teacher.email}">

                            View Profile →

                        </a>


                        <button
                            class="send-request"
                            data-email="${teacher.email}"
                            data-name="${teacher.name}"
                            data-subject="${
                                profile.subject || ""
                            }">

                            📩 Send Request

                        </button>

                    </div>

                </div>

            `;


            teacherContainer.appendChild(
                card
            );

        }
    );


    // =================================
    // VIEW PROFILE EVENTS
    // =================================

    document
        .querySelectorAll(
            ".view-profile"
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
                            "selectedTeacher",
                            email
                        );


                        window.location.href =
                            "teacher-profile-view.html";

                    }
                );

            }
        );


    // =================================
    // SEND REQUEST EVENTS
    // =================================

    document
        .querySelectorAll(
            ".send-request"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        sendTeacherRequest(
                            button.dataset.email,
                            button.dataset.name,
                            button.dataset.subject
                        );

                    }
                );

            }
        );

}


// =====================================
// SEND TEACHER REQUEST
// =====================================

function sendTeacherRequest(
    teacherEmail,
    teacherName,
    subject
) {


    // =================================
    // LOGIN CHECK
    // =================================

    if (!currentUser) {

        alert(
            "Please login as a student first."
        );

        window.location.href =
            "login.html";

        return;

    }


    // =================================
    // STUDENT CHECK
    // =================================

    if (
        currentUser.type !==
        "Student"
    ) {

        alert(
            "Only students can send teacher requests."
        );

        return;

    }


    // =================================
    // SUBJECT CHECK
    // =================================

    if (!subject) {

        alert(
            "This teacher has not added a subject yet."
        );

        return;

    }


    // =================================
    // GET EXISTING REQUESTS
    // =================================

    let requests =
        JSON.parse(
            localStorage.getItem(
                "teacherRequests"
            )
        ) || [];


    // =================================
    // DUPLICATE CHECK
    // =================================

    const duplicate =
        requests.some(
            function (request) {

                return (

                    request.studentEmail ===
                    currentUser.email

                    &&

                    request.teacherEmail ===
                    teacherEmail

                    &&

                    request.subject
                        .toLowerCase() ===
                    subject
                        .toLowerCase()

                    &&

                    request.status ===
                    "Pending"

                );

            }
        );


    if (duplicate) {

        alert(
            "You already sent a request to this teacher."
        );

        return;

    }


    // =================================
    // CREATE REQUEST
    // =================================

    const newRequest = {

        id:
            Date.now(),

        studentName:
            currentUser.name,

        studentEmail:
            currentUser.email,

        teacherName:
            teacherName,

        teacherEmail:
            teacherEmail,

        subject:
            subject,

        status:
            "Pending",

        date:
            new Date().toLocaleString()

    };


    // =================================
    // SAVE REQUEST
    // =================================

    requests.push(
        newRequest
    );


    localStorage.setItem(

        "teacherRequests",

        JSON.stringify(
            requests
        )

    );


    // =================================
    // SUCCESS
    // =================================

    alert(
        "Request sent successfully! 📩"
    );

}


// =====================================
// FILTER TEACHERS
// =====================================

function filterTeachers() {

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
        teachers.filter(
            function (teacher) {


                const profile =
                    teacher.profile;


                const name =
                    (
                        teacher.name ||
                        ""
                    ).toLowerCase();


                const teacherSubject =
                    (
                        profile.subject ||
                        ""
                    ).toLowerCase();


                const teacherArea =
                    (
                        profile.area ||
                        ""
                    ).toLowerCase();


                // =========================
                // SEARCH
                // =========================

                const matchesSearch =
                    !search ||

                    name.includes(
                        search
                    ) ||

                    teacherSubject.includes(
                        search
                    );


                // =========================
                // SUBJECT
                // =========================

                const matchesSubject =
                    !subject ||

                    teacherSubject ===
                    subject;


                // =========================
                // AREA
                // =========================

                const matchesArea =
                    !area ||

                    teacherArea.includes(
                        area
                    );


                return (
                    matchesSearch &&
                    matchesSubject &&
                    matchesArea
                );

            }
        );


    displayTeachers(
        filtered
    );

}


// =====================================
// SEARCH EVENT
// =====================================

searchInput.addEventListener(
    "input",
    filterTeachers
);


// =====================================
// SUBJECT EVENT
// =====================================

subjectFilter.addEventListener(
    "change",
    filterTeachers
);


// =====================================
// AREA EVENT
// =====================================

areaFilter.addEventListener(
    "input",
    filterTeachers
);


// =====================================
// CLEAR BUTTON
// =====================================

clearButton.addEventListener(
    "click",
    function () {

        searchInput.value =
            "";

        subjectFilter.value =
            "";

        areaFilter.value =
            "";


        displayTeachers(
            teachers
        );

    }
);


// =====================================
// INITIAL DISPLAY
// =====================================

displayTeachers(
    teachers
);