document.addEventListener("DOMContentLoaded", function () {
    function handleButtonClick(buttons) {
        buttons.forEach(button => {
            button.addEventListener("click", function () {
                // Remove 'active' class from all buttons in the same group
                buttons.forEach(btn => btn.classList.remove("active"));
                // Add 'active' class to the clicked button
                this.classList.add("active");
            });
        });
    }

    // Select all button groups
    const keySizeButtons = document.querySelectorAll(".key-btn");
    const modeButtons = document.querySelectorAll(".mode-btn");
    const formatButtons = document.querySelectorAll(".format-btn");

    // Apply event listeners
    handleButtonClick(keySizeButtons);
    handleButtonClick(modeButtons);
    handleButtonClick(formatButtons);
});
document.addEventListener("DOMContentLoaded", function () {
    function handleButtonClick(buttons, callback) {
        buttons.forEach(button => {
            button.addEventListener("click", function () {
                // Remove 'active' class from all buttons in the same group
                buttons.forEach(btn => btn.classList.remove("active"));
                // Add 'active' class to the clicked button
                this.classList.add("active");
                
                // Run callback function if provided
                if (callback) callback(this);
            });
        });
    }

    // Select all button groups
    const keySizeButtons = document.querySelectorAll(".key-btn");
    const modeButtons = document.querySelectorAll(".mode-btn");
    const formatButtons = document.querySelectorAll(".format-btn");

    // Apply event listeners
    handleButtonClick(keySizeButtons);
    handleButtonClick(formatButtons);
    
    // Handle Encryption Mode selection
    handleButtonClick(modeButtons, function (selectedButton) {
        const ivInputs = document.querySelectorAll("#decrypt-iv");

        if (selectedButton.innerText === "CBC") {
            ivInputs.forEach(input => input.style.display = "block"); // Show IV
        } else {
            ivInputs.forEach(input => input.style.display = "none");  // Hide IV
        }
    });

    // Initialize IV display on page load
    document.querySelectorAll(".mode-btn.active").forEach(button => {
        if (button.innerText === "ECB") {
            document.querySelectorAll("#decrypt-iv").forEach(input => input.style.display = "none");
        }
    });
});
document.addEventListener("DOMContentLoaded", function () {
    function encryptAES() {
        const plaintext = document.getElementById("encrypt-text").value;
        const key = document.getElementById("encrypt-key").value;
        const mode = document.querySelector(".mode-btn.active").innerText;
        const keySize = document.querySelector(".key-btn.active").innerText.split(" ")[0];
        const iv = document.getElementById("decrypt-iv").value;
        const outputFormat = document.querySelector(".format-btn.active").innerText;

        if (!plaintext) {
            alert("Please enter text to encrypt.");
            return;
        }
        if (!key) {
            alert("Please enter a secret key.");
            return;
        }
        if (!validateKeySize(key, keySize)) {
            alert(`Secret Key must be ${getKeySizeInBytes(keySize)} characters long.`);
            return;
        }
        if (mode === "CBC" && iv.length !== 16) {
            alert("IV must be 16 characters long for CBC mode.");
            return;
        }

        const aesKey = CryptoJS.enc.Utf8.parse(key);
        const aesIv = CryptoJS.enc.Utf8.parse(iv || "0000000000000000");

        let encrypted;
        if (mode === "CBC") {
            encrypted = CryptoJS.AES.encrypt(plaintext, aesKey, {
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7,
                iv: aesIv
            });
        } else {
            encrypted = CryptoJS.AES.encrypt(plaintext, aesKey, {
                mode: CryptoJS.mode.ECB,
                padding: CryptoJS.pad.Pkcs7
            });
        }

        document.getElementById("encrypted-output").value = outputFormat === "Base64"
            ? encrypted.toString()
            : encrypted.ciphertext.toString(CryptoJS.enc.Hex);
    }

    function decryptAES() {
        const encryptedText = document.getElementById("decrypt-text").value;
        const key = document.getElementById("decrypt-key").value;
        const mode = document.querySelector(".mode-btn.active").innerText;
        const keySize = document.querySelector(".key-btn.active").innerText.split(" ")[0];
        const iv = document.getElementById("decrypt-iv").value;
        const inputFormat = document.querySelector(".format-btn.active").innerText;

        if (!encryptedText) {
            alert("Please enter encrypted text to decrypt.");
            return;
        }
        if (!key) {
            alert("Please enter a secret key.");
            return;
        }
        if (!validateKeySize(key, keySize)) {
            alert(`Secret Key must be ${getKeySizeInBytes(keySize)} characters long.`);
            return;
        }
        if (mode === "CBC" && iv.length !== 16) {
            alert("IV must be 16 characters long for CBC mode.");
            return;
        }

        const aesKey = CryptoJS.enc.Utf8.parse(key);
        const aesIv = CryptoJS.enc.Utf8.parse(iv || "0000000000000000");

        let decrypted;
        if (mode === "CBC") {
            decrypted = CryptoJS.AES.decrypt(
                { ciphertext: inputFormat === "Base64" ? CryptoJS.enc.Base64.parse(encryptedText) : CryptoJS.enc.Hex.parse(encryptedText) },
                aesKey, {
                    mode: CryptoJS.mode.CBC,
                    padding: CryptoJS.pad.Pkcs7,
                    iv: aesIv
                }
            );
        } else {
            decrypted = CryptoJS.AES.decrypt(
                { ciphertext: inputFormat === "Base64" ? CryptoJS.enc.Base64.parse(encryptedText) : CryptoJS.enc.Hex.parse(encryptedText) },
                aesKey, {
                    mode: CryptoJS.mode.ECB,
                    padding: CryptoJS.pad.Pkcs7
                }
            );
        }

        document.getElementById("decrypted-output").value = decrypted.toString(CryptoJS.enc.Utf8);
    }

    function validateKeySize(key, size) {
        return key.length === getKeySizeInBytes(size);
    }

    function getKeySizeInBytes(size) {
        const keySizes = { "128": 16, "192": 24, "256": 32 };
        return keySizes[size] || 16;
    }

    document.querySelector(".encrypt-btn").addEventListener("click", encryptAES);
    document.querySelector(".decrypt-btn").addEventListener("click", decryptAES);
});
