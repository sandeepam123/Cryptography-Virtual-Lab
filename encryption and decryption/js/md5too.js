document.addEventListener("DOMContentLoaded", function () {
    let messageInput = document.getElementById("messageInput");
    let hashButton = document.getElementById("hashButton");
    let hashOutput = document.getElementById("hashOutput");

    hashButton.addEventListener("click", function () {
        let inputText = messageInput.value.trim();
        if (inputText === "") {
            alert("Please enter a message to hash.");
            return;
        }
        
        // Generate MD5 Hash
        let md5Hash = CryptoJS.MD5(inputText).toString();
        hashOutput.value = md5Hash;
    });
});

