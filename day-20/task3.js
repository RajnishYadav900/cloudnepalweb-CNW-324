//Temperature Classification
// Write a function that takes an array of temperatures and prints:
// "Very Hot" if temperature > 40
// "Hot" if temperature > 30
// "Cool" otherwise
// Use a for loop.

function temperatureClassification(temperature){
for(let i=0; i<=temperature.length; i++){
    if(temperature[i]>40){
        console.log(temperature[i] + " degree celsius: very hot")
    }
    else if (temperature[i]>30){
        console.log(temperature[i] + " degree celsius: Hot")
    }
    else{
        console.log("cool")
    }
}
}
let temperature=[20,35,46,52,10]
temperatureClassification(temperature)