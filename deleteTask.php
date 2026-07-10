<?php

session_start();

if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    exit("Please log in.");
}

include "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Read the values
    $id = $_POST["id"];
    $user_id = $_SESSION["user_id"];

    // Delete only the logged-in user's task
    $sql = "DELETE FROM task_manager
            WHERE id=? AND user_id=?";

    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        die($conn->error);
    }

    $stmt->bind_param("ii", $id, $user_id);

    if ($stmt->execute()) {

        if ($stmt->affected_rows > 0) {
            echo "success";
        } else {
            echo "Task not found.";
        }

    } else {
        echo $stmt->error;
    }

    $stmt->close();
}

$conn->close();

?>