function sendMessage() {

    let input =
        document.getElementById(
            "messageInput"
        );

    let message =
        input.value;

    if (message === "") {

        return;
    }

    let messageBox =
        document.getElementById(
            "messages"
        );

    let newMessage =
        document.createElement(
            "div"
        );

    newMessage.classList.add(
        "message",
        "sent"
    );

    newMessage.innerText =
        message;

    messageBox.appendChild(
        newMessage
    );

    input.value = "";
}