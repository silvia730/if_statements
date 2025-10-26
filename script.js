const mySubmit = document.getElementById("mySubmit");
const myText = document.getElementById("myText");
const resultElement = document.getElementById("resultElement");
let age;
mySubmit.onclick = function(){
    age = myText.value;
    age = Number(age);
if(age < 0 || age > 100){
    resultElement.textContent = `Invalid Number`;
}
else if(age >=90){
    resultElement.textContent = `A`;
    resultElement.style.color = "yellow";
}
else if ( age >= 70 ){
    resultElement.textContent = `B`;
    resultElement.style.color = "Blue"
}
else if(age >= 50){
    resultElement.textContent = `C`;
    resultElement.style.color = "Orange";
}
else{
    resultElement.textContent = `D`;
    resultElement.style.color = "green";
}
}
