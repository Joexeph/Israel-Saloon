let loginForm = document.querySelector(".my-form");

loginForm.addEventlistener("submit", (e) => {
    e.preventdefault();
    let email = document.getElementById("email");
    let password = document.getElementById("password");

    console.log('Email', email.value);
    console.log('Password', password.value);

    let resetForm = document.querySelector(".my-form");

    resetForm.addEventListener("submit", (e)  => {
        e.preventDefault();
        let email = document.getElementById("email")

        console.log('Email', email.value);
    })
    //process and send to API
});


document.querySelector('.menu-btn').addEventListener('click',() => document.querySelector('.main-menu').classList.toggle('show'));