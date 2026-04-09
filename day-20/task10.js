//Traffic Light Action
// Write a function that prints the action based on traffic light color (red, yellow, green) using switch case.


function trafficLight(color){
    switch(color){
        case "red":
            console.log("stop")
            break;
        case "yellow":
            console.log("get ready for drive")
            break;
        case "green":
            console.log("go...")
            break;
        default:
            console.log("invalid color")            
    }

}
trafficLight("red")
trafficLight("yellow")
trafficLight("green")