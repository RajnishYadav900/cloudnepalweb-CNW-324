//conditinal statement
//if statement
//else statement
//if-else statement
//if-else if-else statement
//nested if statement

// let age=8;
// if(age>=18){
//     console.log("can vote")
// }
// else{
//     console.log("cannot vote.")
// }


// let mark=90;
// if(mark>=90){
//     console.log("A+")
// }
// else if(mark >= 80){
//       console.log("A")
//     }
// else if(mark>=70){
//     console.log("B+")
// }
// else if (mark>=60){
//     console.log("B")
// }
// else{
//     console.log("average mark ")
// }


// let username="Rajnish";
// let ispassword="Raj123"
// if(username === "Rajnish"){
//     console.log("Enter your password")
//     if(ispassword==="Raj123"){
//         console.log("Login Successfull")
//     }
//     else{
//         console.log("Incorrect password")
//     }
// }else{
//     console.log("user not found")
// }


let age=20;
let experience=15;
let isBlacklist = false;

if (isBlacklist){
    console.log("application rejected")
}else{
    if(age<18){
        console.log("recommend for internship")
    }
    else if(age>=18 && experience>2){
        if(age>30){
            console.log("department approval required.")
        }
        else{
            console.log("Eligible for job")
        }

    }
    else{
        console.log("Not eligible for job")
    }
}