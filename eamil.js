function ValidationForm(){
    let username= document.getElementById("username").value;
    let email= document.getElementById("email").value;
    let password= document.getElementById("password").value;


    document.getElementById("username_error").innerHTML="";
    document.getElementById("email_error").innerHTML="";
    document.getElementById("password_error").innerHTML="";
    document.getElementById("result").innerHTML="";

    let valid= true;

    let username_pattern= /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if(!username_pattern.test(username)){
        document.getElementById("username_error").innerHTML="Username must be at least 7 characters long and start with a letter.";

        valid= false;
    }
    let passPattern= /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
    if(!passPattern.test(password)){
        document.getElementById("password_error").innerHTML="Password must be at least 8 characters long and include at least one lowercase letter, one uppercase letter, one number, and one special character.";

        valid= false;
    }
    

    let email_pattern= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!email_pattern.test(email)){
        document.getElementById("email_error").innerHTML="Please enter a valid email address.";

        valid= false;
    }
    if(valid){
        document.getElementById("result").innerHTML="Registration successful!";
        document.getElementById("result").className="success";
    }
}