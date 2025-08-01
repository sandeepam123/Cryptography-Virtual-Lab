function encodeBase64() {
    let inputText = document.getElementById("encode-input").value.trim();
    if (inputText === "") {
        alert("Please enter text to encode!");
        return;
    }
    let encodedText = btoa(inputText);  // Encode to Base64
    document.getElementById("encode-output").value = encodedText;
}

function decodeBase64() {
    let encodedText = document.getElementById("decode-input").value.trim();
    if (encodedText === "") {
        alert("Please enter Base64 text to decode!");
        return;
    }
    try {
        let decodedText = atob(encodedText);  // Decode from Base64
        document.getElementById("decode-output").value = decodedText;
    } catch (error) {
        alert("Invalid Base64 format!");
    }
}
