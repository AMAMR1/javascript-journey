    // const heading = document.getElementById("heading");
    // const description=document.querySelector('.description');
    // const allDescriptions = document.querySelectorAll(".description");

    // console.log(heading);
    // console.log(description);
    // console.log(allDescriptions);

//  DOM Manipulation - text content property
    // const heading = document.getElementById("heading");
    // heading.textContent = "Welcome To My Portfolio";
    // const paragraph = document.getElementsByClassName("description")[0];
    // paragraph.textContent = "Building my first interactive website!.";

//  Event listeners 
    // const button = document.getElementById("changeBtn");
    // const paragraph = document.getElementsByClassName("description")[0];
    // button.addEventListener("click" , function(){
    //     paragraph.textContent = "Welcome To My Portfolio";
    // })
//  Toggle
    //  const button = document.getElementById("changeBtn");
    // const paragraph = document.getElementsByClassName("description")[0];

    //  button.addEventListener("click", function(){
    //      let showWelcome = true;
    //     if(showWelcome){
    //         paragraph.textContent="Welcome to My portfolio";
    //     }else{
    //         paragraph.textContent = "I am learning Javascript";
    //     }
    //     showWelcome=!showWelcome;
    //  })
//  Counter 
    // let increment=document.getElementById("increment");
    // let decrement = document.getElementById("decrement");
    // let reset = document.getElementById("reset");
    // let value = document.getElementById("value");
    // let counter = 0;
    // increment.addEventListener("click",function(){
    //     counter++;
    //     value.textContent=counter;
    // })

    //  decrement.addEventListener("click", function () {
    //    if(counter>0){
    //     counter--;
    //    }
    //     value.textContent = counter;

    //  });

    //  reset.addEventListener("click", function () {
    //    counter = 0;
    //    value.textContent = counter;
    //  });

//  Display Greetings
    // const name = document.getElementById("name");
    // const btn = document.getElementById("btn");
    // const paragraph = document.getElementById("paragraph");

    // btn.addEventListener("click", function(){
    //     if(name.value.trim()===""){
    //         alert("Enter the Name Please")
    //     }else{
    //         paragraph.textContent = "Hello " + name.value.trim();
    //         name.value = "";

    //     }
    // })
// Registration Form - prevent default method
    const form = document.getElementById("registerForm");
    const name=document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if(name.value.trim()==="" ||email.value.trim()==="" ){
        message.textContent = "Please fill in all fields!";
        } else{
        message.textContent = "Registration Successful!";
        name.value = "";
        email.value = "";
        }
    });
