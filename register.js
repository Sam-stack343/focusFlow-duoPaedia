console.log("register.js loaded");
function registerUser(){

  const username=document.getElementById("username").value.trim();

  const email=document.getElementById("email").value.trim();

  const password=document.getElementById("password").value;

  fetch("register.php",{

      method:"POST",

      headers:{
          "Content-Type":"application/x-www-form-urlencoded"
      },

      body:
      "username="+encodeURIComponent(username)+
      "&email="+encodeURIComponent(email)+
      "&password="+encodeURIComponent(password)

  })

  .then(response=>response.text())

  .then(data=>{

      document.getElementById("message").innerHTML=data;

  });

}