//DOM : document object model
document.getElementById("header").textContent="Hello Everyone";
document.getElementById("headerId").innerHTML="<p>paragraph div</p>"
// document.getElementsByClassName("headerClass")[0].innerHTML ="<p>paragraph div</p>";
document.getElementsByClassName("headerClass")[0].innerHTML ="<p>paragraph div</p>";

// let data=document.getElementsByTagName("span")
// for(let i=0; i<=data.length; i++){
//     data[i].innerHTML="Hello"    
// }


// document.getElementById("data").style.color="red";
// document.getElementById("data").style.fontSize="30px";
// document.getElementById("data").style.fontStyle="italic";
// document.getElementById("data").style.fontWeight="bold";

Object.assign(document.getElementById("data").style,{
    "color":"green",
    "fontSize":"30px",
    "fontStyle":"italic",
    "fontWeight":"bold",
});

Object.assign(document.getElementById("Link"),{
    "href":"https://www.google.com/",
    "style":"text-decoration:none; padding:10px; background-color:yellow"
})
