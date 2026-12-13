



const valueUnit = document.querySelector("#valueUnit");
const fromUnit = document.querySelector("#fromUnit");
const toUnit = document.querySelector("#toUnit");
const resultUnit = document.querySelector("#result");

valueUnit.addEventListener("input", calculate);
fromUnit.addEventListener("change", calculate);
toUnit.addEventListener("change", calculate);




const conversionRates = {
    mm: 0.001,
    cm: 0.01,
    dm: 0.1,
    m: 1,
    dam: 10,
    hm: 100,
    km: 1000
};


function calculate() {

    if (valueUnit.value.trim() === ""){
        resultUnit.value = "";
        return;
    }


    const value = Number(valueUnit.value);
    if (value < 0) {
       resultUnit.value = "Vui lòng nhập số lớn hơn hoặc bằng 0";
       return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;

    const fromRate = conversionRates[from];
    const toRate = conversionRates[to];

    const result = value * fromRate / toRate;

    resultUnit.value = result;
}







const massValue = document.querySelector("#massValue");
const fromMass = document.querySelector("#fromMass");
const toMass = document.querySelector("#toMass");
const massResult = document.querySelector("#massResult");

massValue.addEventListener("input", calculateMass);
fromMass.addEventListener("change", calculateMass);
toMass.addEventListener("change", calculateMass);



const massRates = {
    mg: 0.000001,
    g: 0.001,
    lang: 0.1,
    kg: 1,
    yen: 10,
    ta: 100,
    tan: 1000
};


function calculateMass() {

    if (massValue.value.trim() === ""){
       massResult.value = "";
       return;
    }
    const valueMass = Number(massValue.value);

    if (valueMass < 0) {
       massResult.value = "Vui lòng nhập số lớn hơn hoặc bằng 0";
       return;
    }


    const massFrom = fromMass.value;
    const massTo = toMass.value;


    const fromRateMass = massRates[massFrom];
    const toRateMass = massRates[massTo];

    const resultmass = valueMass * fromRateMass / toRateMass;

    massResult.value = resultmass;

}



const temperatureValue = document.querySelector("#temperatureValue");
const fromTemperature = document.querySelector("#fromTemperature");
const toTemperature = document.querySelector("#toTemperature");
const temperatureResult = document.querySelector("#temperatureResult");


temperatureValue.addEventListener("input", calculateTemperature);
fromTemperature.addEventListener("change", calculateTemperature);
toTemperature.addEventListener("change", calculateTemperature);


function calculateTemperature() {
    if (temperatureValue.value.trim() === "") {
        temperatureResult.value = "";
        return;
    }


    const value = Number(temperatureValue.value);
    const from = fromTemperature.value;
    const to = toTemperature.value;
    if (from === "kelvin" && value < 0) {
        temperatureResult.value = "Kelvin không thể âm";
        return;
    }
    let result;

    if (from === "celsius" && to === "fahrenheit") {
        result = value * 9 / 5 + 32;
    } else if (from === "fahrenheit" && to === "celsius") {
        result = (value - 32) * 5 / 9;
    } else if (from === "celsius" && to === "kelvin") {
        result = value + 273.15;
    } else if (from === "kelvin" && to === "celsius") {
        result = value - 273.15
    } else if (from === "fahrenheit" && to === "kelvin") {
        result = (value - 32) * 5 / 9 + 273.15;
    } else if (from === "kelvin" && to === "fahrenheit") {
        result = (value - 273.15) * 9 / 5 + 32;
    } else {
        result = value;
    }
    temperatureResult.value = result;

}




const volumeValue = document.querySelector("#volumeValue");
const fromVolume = document.querySelector("#fromVolume");
const toVolume = document.querySelector("#toVolume");
const volumeResult = document.querySelector("#volumeResult");


volumeValue.addEventListener("input", calculateVolume);
fromVolume.addEventListener("change", calculateVolume);
toVolume.addEventListener("change", calculateVolume);


const volumeRates = {
    ml: 0.001,
    L: 1,
    m3: 1000,
    gal: 3.785411784,
    cup: 0.2365882365
};



function calculateVolume() {
    if (volumeValue.value.trim() === "") {
        volumeResult.value = "";
        return;
    }

    const value = Number(volumeValue.value);

    if (value < 0) {
        volumeResult.value = "Vui lòng nhập số lớn hơn hoặc bằng 0";
        return;
    }

    const from = fromVolume.value;
    const to = toVolume.value;

    const fromRate = volumeRates[from];
    const toRate = volumeRates[to];

    const result = value * fromRate / toRate;

    volumeResult.value = result;
}

















