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
    function encryptDES(text, key, mode, iv, outputFormat) {
        let keyHex = CryptoJS.enc.Utf8.parse(key);
        let encrypted;

        if (mode === "CBC") {
            let ivHex = CryptoJS.enc.Utf8.parse(iv || "00000000"); // Default IV if not provided
            encrypted = CryptoJS.DES.encrypt(text, keyHex, {
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7,
                iv: ivHex
            });
        } else { // ECB Mode
            encrypted = CryptoJS.DES.encrypt(text, keyHex, {
                mode: CryptoJS.mode.ECB,
                padding: CryptoJS.pad.Pkcs7
            });
        }

        return outputFormat === "HEX" ? encrypted.ciphertext.toString(CryptoJS.enc.Hex) : encrypted.toString();
    }

    function decryptDES(encryptedText, key, mode, iv, inputFormat) {
        let keyHex = CryptoJS.enc.Utf8.parse(key);
        let decrypted;

        // Convert encrypted text from HEX or Base64
        let encryptedData;
        if (inputFormat === "HEX") {
            encryptedData = CryptoJS.enc.Hex.parse(encryptedText);
            encryptedData = CryptoJS.lib.CipherParams.create({ ciphertext: encryptedData });
        } else {
            encryptedData = CryptoJS.DES.decrypt(encryptedText, keyHex, {
                mode: mode === "CBC" ? CryptoJS.mode.CBC : CryptoJS.mode.ECB,
                padding: CryptoJS.pad.Pkcs7,
                iv: mode === "CBC" ? CryptoJS.enc.Utf8.parse(iv || "00000000") : undefined
            });
        }

        try {
            decrypted = encryptedData.toString(CryptoJS.enc.Utf8);
        } catch (error) {
            return "Decryption Error";
        }

        return decrypted || "Invalid decryption";
    }

    document.querySelector(".encrypt-btn").addEventListener("click", function () {
        let text = document.getElementById("encrypt-text").value;
        let key = document.getElementById("encrypt-key").value;
        let iv = document.getElementById("decrypt-iv").value;
        let mode = document.querySelector(".mode-btn.active").innerText;
        let outputFormat = document.querySelector(".format-btn.active").innerText;

        if (!text || !key) {
            alert("Please enter text and key for encryption.");
            return;
        }

        let encrypted = encryptDES(text, key, mode, iv, outputFormat);
        document.getElementById("encrypted-output").value = encrypted;
    });

    document.querySelector(".decrypt-btn").addEventListener("click", function () {
        let encryptedText = document.getElementById("decrypt-text").value;
        let key = document.getElementById("decrypt-key").value;
        let iv = document.getElementById("decrypt-iv").value;
        let mode = document.querySelector(".mode-btn.active").innerText;
        let inputFormat = document.querySelector(".format-btn.active").innerText;

        if (!encryptedText || !key) {
            alert("Please enter encrypted text and key for decryption.");
            return;
        }

        let decrypted = decryptDES(encryptedText, key, mode, iv, inputFormat);
        document.getElementById("decrypted-output").value = decrypted;
    });
});
