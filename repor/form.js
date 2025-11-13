let myform = document.getElementById('myform');
myform.addEventListener('submit',(e)=>{
e.preventDefault();
const username=document.getElementById("username").value;
const password=document.getElementById("password").value;


localStorage.setItem (" username",username)
     localStorage.setItem (" password",password)


console.log("logins credation" , username , password )
alert( " this password  " +username + password  );

 


})

 function signup(event){
        event.preventDefault();
    const username =document.getElementById("username").value;
     const password =document.getElementById("password").value;
    console.log('his is ',username,password)
     alert('his is ' , username, password)
 



 function signup(event){
        event.preventDefault();
    const username =document.getElementById("username").value;
     const password =document.getElementById("password").value;
     localStorage.setItem (" username",username)
     localStorage.setItem (" password",password)

    console.log('his is ',username,password)
     alert('his is ' + username+ password)

 }



if (user===username&&pass===password){
    alert("login sucessfull")
    window.location.href="./form.html"
}
else{
    alert("password or username have failde")
}





