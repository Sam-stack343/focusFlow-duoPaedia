<?php

session_start();
if(!isset($_SESSION["user_id"])){
    http_response_code(401);
    exit("Please log in.");
}

include "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $title=$_POST["title"];
    $user_id=$_SESSION["user_id"];

    $sql = "INSERT INTO task_manager(user_id,title,completed)
VALUES(?,?,0)";

    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        die("Prepare failed: " . $conn->error);
    }

    $stmt->bind_param("is",$user_id,$title);

    if ($stmt->execute()) {
        echo "success";
    } else {
        echo "EXECUTE FAILED: " . $stmt->error;
    }

    $stmt->close();
}

$conn->close();
?>