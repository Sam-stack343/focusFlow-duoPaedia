<?php

session_start();

if (!isset($_SESSION["user_id"])) {
    exit("Please log in.");
}

include "db.php";

$user_id = $_SESSION["user_id"];

$username = trim($_POST["username"]);
$email = trim($_POST["email"]);
$currentPassword = $_POST["currentPassword"];
$newPassword = $_POST["newPassword"];

// Get the current user's password hash
$stmt = $conn->prepare("SELECT password FROM users WHERE id=?");
$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();
$user = $result->fetch_assoc();

if (!$user) {
    exit("User not found.");
}

// Verify the current password
if (!password_verify($currentPassword, $user["password"])) {
    exit("Current password is incorrect.");
}

// If a new password was entered, hash it.
// Otherwise, keep the existing password.
if (!empty($newPassword)) {

    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("
        UPDATE users
        SET username=?, email=?, password=?
        WHERE id=?
    ");

    $stmt->bind_param(
        "sssi",
        $username,
        $email,
        $hashedPassword,
        $user_id
    );

} else {

    $stmt = $conn->prepare("
        UPDATE users
        SET username=?, email=?
        WHERE id=?
    ");

    $stmt->bind_param(
        "ssi",
        $username,
        $email,
        $user_id
    );
}

if ($stmt->execute()) {

    echo "✅ Profile updated successfully.";

} else {

    echo "Database Error: " . $stmt->error;

}

$stmt->close();
$conn->close();

?>