
let calculation = JSON.parse(localStorage.getItem('calculation')) || '' ;
displayCalculation(calculation);

function displayCalculation(calculation){
  document.querySelector('.js-result').innerHTML = calculation;
}

function updateCalculation(value){
  calculation += value;
  console.log(calculation);
  localStorage.setItem('calculation', JSON.stringify(calculation));
  displayCalculation(calculation);
}