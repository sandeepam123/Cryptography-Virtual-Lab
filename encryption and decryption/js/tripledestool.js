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
    function encryptTripleDES(plainText, key, iv, mode) {
        let keyHex = CryptoJS.enc.Utf8.parse(key);
        let ivHex = CryptoJS.enc.Utf8.parse(iv);
        
        let encrypted = CryptoJS.TripleDES.encrypt(plainText, keyHex, {
            mode: mode === "CBC" ? CryptoJS.mode.CBC : CryptoJS.mode.ECB,
            padding: CryptoJS.pad.Pkcs7,
            iv: mode === "CBC" ? ivHex : undefined
        });
        
        return encrypted.toString();
    }

    function decryptTripleDES(encryptedText, key, iv, mode) {
        let keyHex = CryptoJS.enc.Utf8.parse(key);
        let ivHex = CryptoJS.enc.Utf8.parse(iv);
        
        let decrypted = CryptoJS.TripleDES.decrypt(encryptedText, keyHex, {
            mode: mode === "CBC" ? CryptoJS.mode.CBC : CryptoJS.mode.ECB,
            padding: CryptoJS.pad.Pkcs7,
            iv: mode === "CBC" ? ivHex : undefined
        });
        
        return decrypted.toString(CryptoJS.enc.Utf8);
    }

    document.querySelector(".encrypt-btn").addEventListener("click", function () {
        let plainText = document.getElementById("encrypt-text").value;
        let key = document.getElementById("encrypt-key").value;
        let iv = document.getElementById("decrypt-iv").value || "0000000000000000";
        let mode = document.querySelector(".mode-btn.active").innerText;
        
        if (!plainText || !key) {
            alert("Please enter both text and key for encryption.");
            return;
        }
        
        let encryptedText = encryptTripleDES(plainText, key, iv, mode);
        document.getElementById("encrypted-output").value = encryptedText;
    });

    document.querySelector(".decrypt-btn").addEventListener("click", function () {
        let encryptedText = document.getElementById("decrypt-text").value;
        let key = document.getElementById("decrypt-key").value;
        let iv = document.getElementById("decrypt-iv").value || "0000000000000000";
        let mode = document.querySelector(".mode-btn.active").innerText;
        
        if (!encryptedText || !key) {
            alert("Please enter both encrypted text and key for decryption.");
            return;
        }
        
        let decryptedText = decryptTripleDES(encryptedText, key, iv, mode);
        document.getElementById("decrypted-output").value = decryptedText;
    });
});
