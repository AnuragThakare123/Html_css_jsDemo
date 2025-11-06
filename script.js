// let h1 = document.querySelector("h1");
// h1.classList.add("hula") 
// h1.classList.remove("hula")



// let h3 = document.querySelector("h3");
// h3.addEventListener("click",function(){
//     h3.style.color = "red";
// })

// let sel = document.querySelector("select");

// let device = document.querySelector("#device")



// sel.addEventListener("change", function(dets){
//    // console.log(dets.target.value);
//    //  device.textContent = "Device Selected"
//     device.textContent = `${dets.target.value} Device Selected`;


// });

let h1 = document.querySelector("h1");



// window.addEventListener("keydown", function(dets){
//     // console.log(dets.key);
//   if(dets.key === " "){
//     h1.textContent = "Spc";
//   }
//   else{
//     h1.textContent = dets.key
//   }
    
// })


// let btnn = document.querySelector("#btnn");
// let fileinp =  document.querySelector("#fileinp")

// btnn.addEventListener("click", function(){
//     fileinp.click();
// });

// fileinp.addEventListener("change", function(dets){
//     // console.dir(dets.target.files[0].name);
//     btnn.textContent =  dets.target.files[0].name;

// })

// ----------------
// submit code


// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main")

// form.addEventListener("submit", function(dets){
//     dets.preventDefault();

//     let card = document.createElement("div");
//     card.classList.add("card");

//     let profile = document.createElement("div");
//     profile.classList.add("profile");

//     card.appendChild(profile);
//     // console.appendChild(profile);
//     console.log(card);

//     let img = document.createElement ("img");
//     img.setAttribute(
//         "src",
//        inputs[0].value
//     );

//     let h3 = document.createElement("h3");
//     h3.textContent = inputs[1].value;
    
//     let h5 = document.createElement("h5");
//     h5.textContent = inputs[2].value;

//     let p = document.createElement("p");
//     p.textContent = inputs[3].value;

//    profile.appendChild(img);
//    card.appendChild(profile);

//    card.appendChild(h3);
//    card.appendChild(h5);
//    card.appendChild(p);

//    main.appendChild(card);

 
// })
 


// ---------------

// // Mouse click code

// let abcd = document.querySelector("#abcd");
// abcd.addEventListener("mouseover",function(){
//     abcd.style.backgroundColor = "green";
// })


// abcd.addEventListener("mouseout",function(){
//     abcd.style.backgroundColor = "red";
// })


// --------------- 

//Mouse move


// let abcd= document.querySelector("#abcd");



// window.addEventListener("mousemove", function(dets){
//     //  console.log(dets.clientX,dets.clientY);
//     abcd.style.top = dets.clientX + "px";
//     abcd.style.left = dets.clientX + "px";
// })

// let abcd = document.querySelector("#abcd");
// abcd.addEventListener("click", function(dets){
//     console.log(dets);
// })

// ------------Form Validation
let naam = document.querySelector("#name");
let form = document.querySelector("form")

form.addEventListener("Submit", function(dets){
        dets.preventDefault();
    
    if(naam.value.length <= 2 ){
            
     document.querySelector("#hide").style .display = "initial";
    
    }else{
        document.querySelector("#hide").style.display = "none";
    }
})