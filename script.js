const display = document.getElementById("display");

function press(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

// Convert degrees to radians
function deg2rad(value) {
    return (value * Math.PI) / 180;
}

// math.js instance
const mathInstance = math.create(math.all);
mathInstance.import({
    sin: (x) => Math.sin(deg2rad(x)),
    cos: (x) => Math.cos(deg2rad(x)),
    tan: (x) => Math.tan(deg2rad(x))
}, { override: true });

function calculate() {
    try {
        const result = mathInstance.evaluate(display.value);
        display.value = mathInstance.format(result, { precision: 12 });
    } catch (err) {
        display.value = "Error";
    }
}

function sin() { press("sin("); }
function cos() { press("cos("); }
function tan() { press("tan("); }
function sqrt() { press("sqrt("); }
function log() { press("log10("); }
function ln() { press("log("); }
function power() { press("^"); }

// Keyboard support
document.addEventListener("keydown", e => {
    if ("0123456789+-*/().^".includes(e.key)) press(e.key);
    else if (e.key === "Enter") calculate();
    else if (e.key === "Backspace") display.value = display.value.slice(0,-1);
});
