const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.id;

        if (value === "=") {
            try {
                // Validar expresión antes de calcular
                if (/^[0-9+\-*/.() ]+$/.test(currentInput)) {
                    const result = Function('"use strict"; return (' + currentInput + ')')();
                    display.value = result;
                    currentInput = result.toString();
                } else {
                    display.value = "Error";
                    currentInput = "";
                }
            } catch (error) {
                display.value = "Error";
                currentInput = "";
            }

        } else if (value === "ac") {
            display.value = "";
            currentInput = "";

        } else if (value === "de") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;

        } else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});
