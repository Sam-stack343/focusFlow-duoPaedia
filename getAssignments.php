<?php

session_start();

if(!isset($_SESSION["user_id"])){
    http_response_code(401);
    exit("Please log in.");
}

include "db.php";

$user_id = $_SESSION["user_id"];

$stmt = $conn->prepare("
SELECT *
FROM assign_manager
WHERE user_id=?
ORDER BY dueDate ASC
");

$stmt->bind_param("i",$user_id);

$stmt->execute();

$result = $stmt->get_result();

$assignments = [];

while($row = $result->fetch_assoc()){
    $assignments[] = $row;
}

echo json_encode($assignments);

$stmt->close();
$conn->close();

?>