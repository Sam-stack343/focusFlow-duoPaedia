<?php

session_start();
include "db.php";

if(!isset($_SESSION["user_id"])){
    http_response_code(401);
    exit("Please log in.");
}

if($_SERVER["REQUEST_METHOD"]=="POST"){

    $title = trim($_POST["assignLabel"]);
    $date = $_POST["assignDate"];
    $intensity = trim($_POST["assignIntensity"]);
    $daysLeft = (int)$_POST["daysToDueDate"];

    $user_id = $_SESSION["user_id"];

    // Debug
    echo "Session user_id = ".$user_id."<br>";

    $stmt = $conn->prepare("
        INSERT INTO assign_manager
        (user_id, assgn, dueDate, intensity, daysLeft)
        VALUES (?, ?, ?, ?, ?)
    ");

    if(!$stmt){
        die("Prepare failed: ".$conn->error);
    }

    $stmt->bind_param(
        "isssi",
        $user_id,
        $title,
        $date,
        $intensity,
        $daysLeft
    );

    if($stmt->execute()){

        echo "Assignment saved successfully.";

    }else{

        echo "Execute failed: ".$stmt->error;

    }

    $stmt->close();
}

$conn->close();

?>