console.log("login.js loaded");

function loginUser(){

  const email=document.getElementById("email").value.trim();

  const password=document.getElementById("password").value;

  fetch("login.php",{

      method:"POST",

      headers:{
          "Content-Type":"application/x-www-form-urlencoded"
      },

      body:
      "email="+encodeURIComponent(email)+
      "&password="+encodeURIComponent(password)

  })

  .then(response=>response.text())

  .then(data=>{

      if(data==="success"){

          window.location="dashboard.php";

      }else{

          document.getElementById("message").innerHTML=data;

      }

  });

}