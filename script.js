let $ = document;

let inputWeight = $.getElementById("inputWeight");
let inputHeight = $.getElementById("inputHeight");
let lblWeight = $.getElementById("lblWeight");
let lblHeight = $.getElementById("lblHeight");
let resultNum = $.getElementById("resultNum");
let resultTxt = $.getElementById("resultTxt");

function resultBMI() {
  let weightVal = inputWeight.value;
  let heightVal = inputHeight.value;

  lblWeight.innerHTML = weightVal + " kg";
  lblHeight.innerHTML = heightVal + " cm";

  let result = (weightVal / Math.pow(heightVal / 100, 2)).toFixed(1);
  resultNum.innerHTML = result;

  if (result < 18.5) {
    resultTxt.innerHTML = "کم وزنی";
    resultTxt.style.color = "#ffc44d";
  } else if (result >= 18.5 && result <= 24.9) {
    resultTxt.innerHTML = "نرمال";
    resultTxt.style.color = "#0be881";
  } else if (result >= 25 && result < 29.9) {
    resultTxt.innerHTML = "اضافه وزن";
    resultTxt.style.color = "#ff884d";
  } else {
    resultTxt.innerHTML = "چاق";
    resultTxt.style.color = "#ff5e4d";
  }
}

inputWeight.addEventListener("input", resultBMI);
inputHeight.addEventListener("input", resultBMI);
