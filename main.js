// colecting info
 // slider items | array.from | ES6 Feactuer

let sliderelements = Array.from(document.querySelectorAll(".slider-container span"));

// number of elements inside the array 
let slidesCount = sliderelements.length;

//first slide 
let currentSlide = 1;

//slide number element
let siderNumber = document.querySelector("#slide-number");

//prev and next button
let nextBtn = document.querySelector("#next");
let prevBtn = document.querySelector("#prev");

//hundle click on prev and next btn
nextBtn.onclick = nextSlide;
prevBtn.onclick  = prevSlide;


//the indicator span 
let indicator = document.getElementById("indicator");

//creat main ul element

let indicatorElement = document.createElement("ul")
indicatorElement.setAttribute("id", "indicator-ul")
indicatorElement.classList.add("indicator-ul")


// console.log(indicatorElement)

for(let i = 1; i <= slidesCount ;i++ ){
    //create li
    let indicatorLi = document.createElement("li");
    indicatorLi.setAttribute('data-slide', i);
    // item content
    indicatorLi.appendChild(document.createTextNode(i));
    indicatorElement.appendChild(indicatorLi);
}
indicator.appendChild(indicatorElement);

// making the li inside the ul in array
let bulletNums = Array.from(document.querySelectorAll(".indicator-ul li"))
//----------------______________----------------
//loop throw the li array 
for (let i = 0 ; i < bulletNums.length; i++) {
    bulletNums[i].onclick = function(){

        currentSlide = parseInt(this.getAttribute('data-slide'))
        checker ()
    }
        

}



//treager the checker function
    checker ()

// function next slide 
function nextSlide(){
   if(currentSlide === slidesCount){
    return false
   }else{
        currentSlide++;
        checker()
   }
}
// prev slide function
function prevSlide(){
    if(currentSlide === 1){
        return false
    }else{
        currentSlide--;
        checker()
   }
}

// the checker function
function checker (){
    //set the slid number
    siderNumber.textContent =`Slide # ${currentSlide} of ${slidesCount}`
    //remove all active
    removeAllActive ();

    // set active class on curent slide
    sliderelements[currentSlide - 1].classList.add("active")
    
    // set active on curent indicatorLi
    indicatorElement.children[currentSlide-1].classList.add("active");

    // check if the current slid is the fist
    if (currentSlide == 1) {
        //add disable
        prevBtn.classList.add("disabled");
    }else{
        //remove dis abled
        prevBtn.classList.remove("disabled");
    }

    // check if its the last
    if (currentSlide === slidesCount){
        //add disabled
        nextBtn.classList.add("disabled");
    }else{
        // remove disabled
        nextBtn.classList.remove("disabled");
    }



}

//remove all active classes from all 
function removeAllActive (){
// loop throw the main element
sliderelements.forEach(function (e){

    e.classList.remove("active")
})

//loop throw  li
bulletNums.forEach(function (e){
    e.classList.remove("active")
})

}