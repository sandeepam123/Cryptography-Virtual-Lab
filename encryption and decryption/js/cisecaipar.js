document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("controls");
    const hInput = document.querySelector("#heading-input");
    const hOutput = document.querySelector("#heading-output");
    const selectEncodeOrDecode = document.getElementsByName("code");
    const inputText = document.getElementById("input-text");
    const outputText = document.getElementById("output-text");
    const shiftKey = document.getElementById("shift-input");
    const modulo = document.getElementById("mod-input");
    const alphabet = document.getElementById("alphabet-input");
    const letterCase = document.getElementById("letter-case");
    const foreignChars = document.getElementById("foreign-chars");

    selectEncodeOrDecode.forEach((option) => {
        option.addEventListener("click", () => {
            hInput.textContent = option.value === "encode" ? "Plaintext" : "Ciphertext";
            hOutput.textContent = option.value === "encode" ? "Ciphertext" : "Plaintext";
            inputText.value = "";
            outputText.textContent = "";
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let inputTextValue = inputText.value.trim();
        let selectedOption = [...selectEncodeOrDecode].find((option) => option.checked).value;
        let shiftValue = parseInt(shiftKey.value, 10) || 0;
        let moduloValue = parseInt(modulo.value, 10) || 26;
        let alphabetValue = alphabet.value || "abcdefghijklmnopqrstuvwxyz0123456789";
        let letterCaseValue = parseInt(letterCase.value, 10);
        let foreignCharsValue = parseInt(foreignChars.value, 10);

        function removeForeignChars(input) {
            return input.replace(/[^a-zA-Z0-9 ]/g, "");
        }

        function caesarCipher(decode, text, shift, mod, charset, foreignChars) {
            shift = decode === "decode" ? -shift : shift;

            if (foreignChars === 1) {
                text = removeForeignChars(text);
            }

            charset = charset.toLowerCase();
            let result = "";

            for (let i = 0; i < text.length; i++) {
                let char = text.charAt(i);
                let index = charset.indexOf(char.toLowerCase());

                if (index !== -1) {
                    let newIndex = (index + shift) % mod;
                    newIndex = newIndex < 0 ? newIndex + mod : newIndex;
                    char = char === char.toLowerCase() ? charset[newIndex] : charset[newIndex].toUpperCase();
                }
                result += char;
            }
            return result;
        }

        let cipherOutput = caesarCipher(selectedOption, inputTextValue, shiftValue, moduloValue, alphabetValue, foreignCharsValue);

        if (letterCaseValue === 2) {
            cipherOutput = cipherOutput.toLowerCase();
        } else if (letterCaseValue === 3) {
            cipherOutput = cipherOutput.toUpperCase();
        }

        outputText.textContent = cipherOutput;
    });
});
