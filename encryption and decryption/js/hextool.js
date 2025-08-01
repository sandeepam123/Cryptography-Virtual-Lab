// Encoding function
function encode() {
    const input = document.getElementById("encodeInput").value;
    if (!input) {
        alert("Please enter some text to encode.");
        return;
    }
    let hex = '';
    for (let i = 0; i < input.length; i++) {
        hex += input.charCodeAt(i).toString(16).padStart(2, '0');
    }
    document.getElementById("encodeOutput").value = hex;
}

// Decoding function
function decode() {
    const input = document.getElementById("decodeInput").value;
    if (!input) {
        alert("Please enter some hex to decode.");
        return;
    }
    let text = '';
    for (let i = 0; i < input.length; i += 2) {
        const hexByte = input.substr(i, 2);
        text += String.fromCharCode(parseInt(hexByte, 16));
    }
    document.getElementById("decodeOutput").value = text;
}