let celsius = document.getElementById("celsius");

let fahrenheit = document.getElementById("fahrenheit");

let temperature = document.getElementById("temperature");

let output;

const convert_btn = document.getElementById("convert");

convert_btn.onclick = function(){
    let degree_enter = document.getElementById("degree").value;
    degree_enter = Number(degree_enter);
    console.log(degree_enter)

   if(celsius.checked){
    output = (degree_enter - 32) *(5/9); 
    temperature.textContent = `${output.toFixed(1)} °F`

    }else if(fahrenheit.checked){

    output = degree_enter * 9/5 + 35;
    temperature.textContent =`${output.toFixed(1)} °C`;

}
  
}