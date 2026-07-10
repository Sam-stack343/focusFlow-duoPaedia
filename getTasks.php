<?php

session_start();
if(!isset($_SESSION["user_id"])){
    http_response_code(401);
    exit("Please log in.");
}

include "db.php";

$user_id=$_SESSION["user_id"];

$stmt=$conn->prepare(
    "SELECT * FROM task_manager
     WHERE user_id=?
     ORDER BY created_at DESC"
);

$stmt->bind_param("i",$user_id);

$stmt->execute();

$result=$stmt->get_result();

$tasks=[];

while($row=$result->fetch_assoc()){
    $tasks[]=$row;
}

echo json_encode($tasks);

$conn->close();

?>