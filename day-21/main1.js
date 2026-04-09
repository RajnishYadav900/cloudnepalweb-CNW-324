let sliderImages=document.querySelectorAll("img");
let nextBtn=document.querySelector(".next");
let prevBtn=document.querySelector(".prev");
let indicator=document.querySelectorAll(".dot");

let counter=0;
let imageSlider;
nextBtn.addEventListener("click",sliderNext)
function sliderNext(){
    sliderImages[counter].style.animation="next1 0.5s ease-in-out forwards";
    if(counter>=sliderImages.length -1){
        counter=0;
    }else{
        counter++;
    }
    sliderImages[counter].style.animation="next2 0.5s ease-in-out forwards";    
}




prevBtn.addEventListener("click",prevslider)
function prevslider(){
    sliderImages[counter].style.animation="prev1 0.5s ease-in-out forwards";
    if(counter===0){
        counter=sliderImages.length-1;
    }else{
        counter--;
    }
    sliderImages[counter].style.animation="prev2 0.5s ease-in-out forwards";   
}

function autoImagesSlider(){
    imageSlider=setInterval(sliderNext,2000)
}
autoImagesSlider();

let container=document.querySelector(".container");
container.addEventListener("mouseover",()=>{
    clearInterval(imageSlider)
});
container.addEventListener("mouseout",autoImagesSlider)


function updateIndicator(){
    indicator.forEach((dot,index)=>{
        dot.classList.remove("active");
        if(counter===index){
            dot.classList.add("active")
        }
    });
 
} 
indicator.forEach((dot)=>{
    dot.addEventListener("click",function(){
        indicator.forEach((dot)=>dot.classList.remove("active"));
        dot.classList.add("active");

        let ImageId=parseInt(dot.getAttribute("attr"),10);

        if (ImageId>counter){
            sliderImages[counter].style.animation="next1 0.5s ease-in-out forwards";
            counter=ImageId;
            sliderImages[counter].style.animation="next2 0.5s ease-in-out forwards";

        }
        else if(ImageId<counter){
            sliderImages[counter].style.animation="prev1 0.5s ease-in-out forwards";
            counter=ImageId;
            sliderImages[counter].style.animation="prev2 0.5s ease-in-out forwards";

        }
        updateIndicator();
    });
});
