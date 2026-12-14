// ========================================
// LEARNLINK STUDENT PROFILE
// ========================================


const studentForm =
    document.getElementById(
        "studentForm"
    );


// ================================
// CHECK USER
// ================================

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "currentUser"
        )
    );


if (
    !currentUser ||
    currentUser.type !== "Student"
) {

    alert(
        "Please login as a Student first."
    );

    window.location.href =
        "login.html";

}



// ================================
// LOAD USER NAME
// ================================

const studentNameInput =
    document.getElementById(
        "studentName"
    );


if (currentUser) {

    studentNameInput.value =
        currentUser.name;

}



// ================================
// SAVE STUDENT PROFILE
// ================================

studentForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const student = {

            id:
                currentUser.id,

            name:
                document.getElementById(
                    "studentName"
                ).value.trim(),

            class:
                document.getElementById(
                    "className"
                ).value.trim(),

            institution:
                document.getElementById(
                    "institution"
                ).value.trim(),

            subject:
                document.getElementById(
                    "subject"
                ).value.trim(),

            area:
                document.getElementById(
                    "area"
                ).value.trim(),

            phone:
                document.getElementById(
                    "phone"
                ).value.trim(),

            type:
                "Student"

        };



        // Get existing students

        let students =
            JSON.parse(
                localStorage.getItem(
                    "students"
                )
            ) || [];



        // Check if profile already exists

        const existingIndex =
            students.findIndex(
                function (item) {

                    return item.id ===
                        currentUser.id;

                }
            );



        if (
            existingIndex !== -1
        ) {

            // Update existing profile

            students[existingIndex] =
                student;

        }

        else {

            // Add new profile

            students.push(student);

        }



        // Save

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );



        // Update preview

        updatePreview(student);



        alert(
            "Student profile saved successfully!"
        );

    }
);



// ================================
// PROFILE PREVIEW
// ================================

function updatePreview(student) {

    document.getElementById(
        "previewAvatar"
    ).textContent =
        student.name
            .charAt(0)
            .toUpperCase();


    document.getElementById(
        "previewName"
    ).textContent =
        student.name;


    document.getElementById(
        "previewInstitution"
    ).textContent =
        student.institution;


    document.getElementById(
        "previewClass"
    ).textContent =
        student.class;


    document.getElementById(
        "previewSubject"
    ).textContent =
        student.subject;


    document.getElementById(
        "previewArea"
    ).textContent =
        student.area;

}



// ================================
// LOAD SAVED PROFILE
// ================================

function loadStudentProfile() {

    const students =
        JSON.parse(
            localStorage.getItem(
                "students"
            )
        ) || [];


    const student =
        students.find(
            function (item) {

                return item.id ===
                    currentUser.id;

            }
        );


    if (!student) {
        return;
    }


    document.getElementById(
        "studentName"
    ).value =
        student.name;


    document.getElementById(
        "className"
    ).value =
        student.class;


    document.getElementById(
        "institution"
    ).value =
        student.institution;


    document.getElementById(
        "subject"
    ).value =
        student.subject;


    document.getElementById(
        "area"
    ).value =
        student.area;


    document.getElementById(
        "phone"
    ).value =
        student.phone;


    updatePreview(student);

}


loadStudentProfile();



// ================================
// LOGOUT
// ================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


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