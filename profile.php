<?php

session_start();

if (!isset($_SESSION["user_id"])) {
    header("Location: login.html");
    exit();
}

include "db.php";

$user_id = $_SESSION["user_id"];

$stmt = $conn->prepare("
SELECT username,email,created_at
FROM users
WHERE id=?
");

$stmt->bind_param("i",$user_id);

$stmt->execute();

$user=$stmt->get_result()->fetch_assoc();

?>
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<title>My Profile</title>

<link rel="stylesheet" href="DuoPaedia.css">

</head>

<body>

<div class="topMenu">

<h2>DuoPaedia - Profile</h2>

</div>

<div class="profile-container">

<div class="profile-card">

<div class="profile-picture">

👤

</div>

<h2>My Profile</h2>

<label>Username</label>

<input
type="text"
id="username"
value="<?php echo htmlspecialchars($user['username']); ?>">

<label>Email</label>

<input
type="email"
id="email"
value="<?php echo htmlspecialchars($user['email']); ?>">

<label>Account created:</label>

<input
type="text"
value="<?php echo $user['created_at']; ?>"
disabled>

<hr>

<h3>Change Password</h3>


<label>Current Password</label>

<input
type="password"
id="currentPassword"
placeholder="Current Password">

<input
type="password"
id="newPassword"
placeholder="New Password">


<input
type="password"
id="confirmPassword"
placeholder="Confirm Password">

<br><br>

<button onclick="updateProfile()">

Save Changes

</button>

<a href="logout.php">

<button>

Logout

</button>

</a>

<p id="message"></p>

</div>

</div>

<script src="profile.js"></script>

</body>

</html>