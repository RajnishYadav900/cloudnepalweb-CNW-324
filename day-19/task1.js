//Question 2: Online Order Eligibility
// - Customer can place order if logged in and has items in cart
// - Free shipping if total price > Rs.1000 or premium member
// - If customer is banned, order is block

let isBanned=false;
let loggedIn=true;
let cartitem=3;
let premium=false;
let totalPrice=1000;

if(isBanned){
    console.log("order is blocked")
}
else if(loggedIn && cartitem>0){
    console.log("ordered successfull")
    if(premium || totalPrice>1000){
        console.log("free shopping")
    }
    else{
        console.log("shipping charges apply")
    }
}else{
    console.log("cannot place order:login or items to cart")
}


