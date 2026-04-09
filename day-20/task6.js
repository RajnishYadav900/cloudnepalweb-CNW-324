//Day Type
// Write a function that takes a day name string and prints "Weekday" or "Weekend" using switch case

// Function to check day type
function checkDayType(day) {
    switch (day) {
        case "saturday":
            console.log(day + ": Weekend");
            break;

        case "sunday":
        case "monday":
        case "tuesday":
        case "wednesday":
        case "thursday":
        case "friday":
            console.log(day + ": Weekday");
            break;

        default:
            console.log("Invalid day");
    }
}
checkDayType("sunday");
checkDayType("saturday");