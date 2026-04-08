document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let studentName = document.getElementById("studentName").innerText;

    if(name === "") {
        alert("Please enter your name");
        return;
    }

    alert("Welcome, " + name );
});