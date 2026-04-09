//Question 8: ATM Withdrawal Validation
// - Withdrawal allowed only if enough balance
// - Minimum withdrawal Rs.100
// - Amount must be multiple of 100
// - Show error message if conditions fail


let balance=10000;
let withdrawAmount=110;

if(withdrawAmount>=100){
if(withdrawAmount%100!=0){
    console.log("Error, Amount must be multiple of 100.")
} 
else if(withdrawAmount>balance){
    console.log("Error,Insufficient balance")
}
else{
    balance=balance-withdrawAmount;
    console.log("Withdraw successfull!!")
    console.log("Remaining Balance is Rs:" +balance)
}
}
else{
    console.log("Error, minimum withdraw is rs 100")
}
