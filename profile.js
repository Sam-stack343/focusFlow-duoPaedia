function updateProfile(){

  console.log("===== updateProfile() started =====");

  const username = document.getElementById("username").value.trim();
  console.log("Username:", username);

  const email = document.getElementById("email").value.trim();
  console.log("Email:", email);

  const currentPassword = document.getElementById("currentPassword").value;
  console.log("Current password entered:", currentPassword);

  const newPassword = document.getElementById("newPassword").value;
  console.log("New password entered:", newPassword);

  const confirmPassword = document.getElementById("confirmPassword").value;
  console.log("Confirm password entered:", confirmPassword);

  if(username === "" || email === ""){

      console.log("Username or email is empty.");

      alert("Username and Email cannot be empty.");

      return;

  }

  if(newPassword !== confirmPassword){

      console.log("Passwords do not match.");

      alert("New passwords do not match.");

      return;

  }

  console.log("Validation passed.");

  console.log("Sending request to updateProfile.php...");

  fetch("updateProfile.php",{

      method:"POST",

      headers:{
          "Content-Type":"application/x-www-form-urlencoded"
      },

      body:
      "username="+encodeURIComponent(username)+
      "&email="+encodeURIComponent(email)+
      "&currentPassword="+encodeURIComponent(currentPassword)+
      "&newPassword="+encodeURIComponent(newPassword)

  })

  .then(response=>{

      console.log("Response received from PHP.");

      return response.text();

  })

  .then(data=>{

      console.log("PHP Response:");

      console.log(data);

      document.getElementById("message").innerHTML=data;

      console.log("Message displayed on page.");

      console.log("===== updateProfile() finished =====");

  })

  .catch(error=>{

      console.log("Fetch failed.");

      console.error(error);

  });

}