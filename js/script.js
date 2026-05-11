function submitForm() {
    let userName = document.getElementById("name").value;
    if (userName === "") {
        alert("Please enter your name.");
    }
    else {
        confirm("Thank you, " + userName + "! Your form was submitted.");
    }
}