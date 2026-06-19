const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        if (value === "AC") {
            display.textContent="0";
        }
        else if (value === "DEL") {
            display.textContent = display.textContent.slice(0, -1) || "0";
        }
        else if (value === "=") {
            try {
                let expression = display.textContent
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-");
                display.textContent = eval(expression);
            } catch {
                display.textContent = "Error";
            }
        }
        else{
            if (display.textContent === "0" || display.textContent === "Error") {
                display.textContent = value;
            } else {
                display.textContent += value;
            }
        }
    });
});