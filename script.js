
function convertTemperature() {

    const temperature = parseFloat(
        document.getElementById("temperature").value
    );

    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;
    const resultElement = document.getElementById("result");

    if (document.getElementById("temperature").value.trim() === "") {
        resultElement.textContent = "Please enter a temperature!";
        return;
    }

    if (!Number.isFinite(temperature)) {
        resultElement.textContent = "Invalid temperature!";
        return;
    }

    // Convert input to Celsius first
    let celsius;

    if (fromUnit === "C") {
        celsius = temperature;
    } else if (fromUnit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    // Convert Celsius to selected unit
    let result;

    if (toUnit === "C") {
        result = celsius;
    } else if (toUnit === "F") {
        result = (celsius * 9 / 5) + 32;
    } else {
        result = celsius + 273.15;
    }

    const symbols = {
        C: "°C",
        F: "°F",
        K: "K"
    };

    resultElement.textContent =
        result.toFixed(2) + " " + symbols[toUnit];
}
