const database = [

    {
        name: "Rahim",
        subject: "Mathematics",
        location: "Mirpur"
    },

    {
        name: "Karim",
        subject: "Physics",
        location: "Uttara"
    },

    {
        name: "Nadia",
        subject: "Programming",
        location: "Dhanmondi"
    }

];

function searchData() {

    let keyword =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let result =
        document
        .getElementById("resultBox");

    result.innerHTML = "";

    let filteredData = database.filter(

        function (item) {

            return (
                item.name.toLowerCase().includes(keyword) ||

                item.subject.toLowerCase().includes(keyword) ||

                item.location.toLowerCase().includes(keyword)
            );
        }
    );

    filteredData.forEach(

        function (item) {

            result.innerHTML += `

                <div class="card">

                    <h3>${item.name}</h3>

                    <p>${item.subject}</p>

                    <p>${item.location}</p>

                </div>

            `;
        }
    );
}
function searchUser() {

    let input =
        document
            .getElementById(
                "searchInput"
            )
            .value;

    console.log(input);
}