const form = document.getElementById ("form");



form.addEventListener ("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // store data

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);


    //go to the next page
    window.location.href = "About.html";

})
   