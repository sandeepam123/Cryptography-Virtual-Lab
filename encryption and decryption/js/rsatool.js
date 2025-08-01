// Ensure you include NodeForge in your project
// You can get it via a CDN: <script src="https://cdnjs.cloudflare.com/ajax/libs/forge/0.10.0/forge.min.js"></script>

document.addEventListener("DOMContentLoaded", function () {
    const generateKeysBtn = document.getElementById("generate-keys");
    const encryptBtn = document.querySelector(".encrypt-btn");
    const decryptBtn = document.querySelector(".decrypt-btn");

    generateKeysBtn.addEventListener("click", generateKeys);
    encryptBtn.addEventListener("click", encryptText);
    decryptBtn.addEventListener("click", decryptText);

    function generateKeys() {
        try {
            let keySize = parseInt(document.getElementById("key-size").value);
            if (!keySize) {
                alert("Please select a valid key size.");
                return;
            }
            
            console.log("Generating RSA keys of size:", keySize);
            let keys = forge.pki.rsa.generateKeyPair({ bits: keySize, e: 0x10001 });
            
            let publicKeyPem = forge.pki.publicKeyToPem(keys.publicKey);
            let privateKeyPem = forge.pki.privateKeyToPem(keys.privateKey);
            
            document.getElementById("public-key").value = publicKeyPem;
            document.getElementById("private-key").value = privateKeyPem;
            console.log("Keys generated successfully.");
        } catch (error) {
            console.error("Error generating keys:", error);
            alert("Error generating RSA keys: " + error.message);
        }
    }

    function encryptText() {
        let plaintext = document.getElementById("encrypt-plaintext").value;
        let publicKeyPem = document.getElementById("encrypt-key").value;

        try {
            let publicKey = forge.pki.publicKeyFromPem(publicKeyPem);
            let encrypted = publicKey.encrypt(forge.util.encodeUtf8(plaintext), "RSAES-PKCS1-V1_5");
            document.getElementById("encrypted-output").value = forge.util.encode64(encrypted);
        } catch (error) {
            alert("Error in encryption: " + error.message);
        }
    }

    function decryptText() {
        let ciphertext = document.getElementById("decrypt-ciphertext").value;
        let privateKeyPem = document.getElementById("decrypt-key").value;

        try {
            let privateKey = forge.pki.privateKeyFromPem(privateKeyPem);
            let decrypted = privateKey.decrypt(forge.util.decode64(ciphertext), "RSAES-PKCS1-V1_5");
            document.getElementById("decrypted-output").value = forge.util.decodeUtf8(decrypted);
        } catch (error) {
            alert("Error in decryption: " + error.message);
        }
    }
});