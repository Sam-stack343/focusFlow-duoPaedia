<?php

session_start();

include "db.php";

$email = trim($_POST["email"]);
$password = $_POST["password"];

$sql = $conn->prepare("SELECT * FROM users WHERE email=?");

$sql->bind_param("s",$email);

$sql->execute();

$result = $sql->get_result();

if($result->num_rows==0){

    echo "Email not found.";

    exit();

}

$user = $result->fetch_assoc();

if(password_verify($password,$user["password"])){

    $_SESSION["user_id"]=$user["id"];
    $_SESSION["username"]=$user["username"];

    echo "success";

}else{

    echo "Incorrect password.";

}

$conn->close();

?>