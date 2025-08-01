document.addEventListener("DOMContentLoaded", function () {
    let messageInput = document.getElementById("messageInput");
    let keyInput = document.getElementById("keyInput");
    let hashAlgorithm = document.getElementById("hashAlgorithm");
    let hashButton = document.getElementById("hashButton");
    let hashOutput = document.getElementById("hashOutput");

    hashButton.addEventListener("click", function () {
        let message = messageInput.value.trim();
        let key = keyInput.value.trim();
        let algorithm = hashAlgorithm.value;

        if (message === "" || key === "") {
            alert("Please enter both message and secret key.");
            return;
        }

        let hash;
        if (algorithm === "SHA-256") {
            hash = CryptoJS.HmacSHA256(message, key).toString();
        } else if (algorithm === "SHA-512") {
            hash = CryptoJS.HmacSHA512(message, key).toString();
        } else if (algorithm === "MD5") {
            hash = CryptoJS.HmacMD5(message, key).toString();
        }

        hashOutput.value = hash;
    });
});
