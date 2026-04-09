//Days in a Month
// Write a function that takes a month number (1–12) and prints the number of days in that month using switch case.

function getDays(month){
    switch(month){
        case "Baisakh":
            console.log("30 days")
            break;
        case "Jestha":
            console.log("30 days")
            break; 
        case "Asar":
            console.log("30 days")
            break; 
        case "Shrawan":
            console.log("30 days")
            break;
        case "Bhadra":
            console.log("31 days")
            break;
        case "Ashwin":
            console.log("29 days")
            break;
        case "Kartik":
            console.log("28 days")
            break;
        case "Mangsir":
            console.log("30 days")
            break;
        case "Poush":
            console.log("31 days")
            break;
        case "Magh":
            console.log("30 days")
            break;
        case "Falgun":
            console.log("30 days")
            break;
        case "Chhaitra":
            console.log("28 days")
            break; 
        default:
            console.log("invalid month")
            break;     
    }

}
getDays("Baisakh")
getDays("Ashwin")
getDays("janu")