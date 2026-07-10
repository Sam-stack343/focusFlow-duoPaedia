<?php

include "db.php";

$username = trim($_POST["username"]);
$email = trim($_POST["email"]);
$password = $_POST["password"];

// Check if email already exists
$check = $conn->prepare("SELECT id FROM users WHERE email=?");

$check->bind_param("s",$email);

$check->execute();

$result = $check->get_result();

if($result->num_rows>0){

    echo "Email already exists.";

    exit();

}

$hashedPassword=password_hash($password,PASSWORD_DEFAULT);

$sql=$conn->prepare("INSERT INTO users(username,email,password)
VALUES(?,?,?)");

$sql->bind_param(
    "sss",
    $username,
    $email,
    $hashedPassword
);

if($sql->execute()){
    echo "Registration successful.";
}else{
    echo "Registration failed.";
}

$sql->close();

$conn->close();

?>