<?php
session_start();

if(!isset($_SESSION["user_id"])){
    header("Location: login.html");
    exit();
}
?>

<!DOCTYPE html>
<html>

<head>

    <title>DuoPaedia Analytics</title>

    <link rel="stylesheet" href="DuoPaedia.css">

</head>

<body>

<div class="topMenu">

    <span>
        <button id="hamburger-icon">&#9776;</button>
        Analytics
    </span>

    <span id="title">
        <h3>DuoPaedia</h3>
    </span>

    <span></span>

    <span>
        <button id="themes">Dark Mode</button>
    </span>

</div>

<div class="page">

<div class="side-page">

<div class="dash-board"><a href="dashboard.php">Home</a></div>

<div class="dash-board"><a href="tasks.php">Tasks</a></div>

<div class="dash-board"><a href="profile.php">Profile</a></div>

<div class="dash-board"><a href="analytics.php">Analytics</a></div>

</div>


<div class="analytics-page">

<h1>Analytics Dashboard</h1>

<div class="analytics-grid">

<div class="analytics-card">

<h3>Total Tasks</h3>

<p id="totalTasks">0</p>

</div>

<div class="analytics-card">

<h3>Completed Tasks</h3>

<p id="completedTasks">0</p>

</div>

<div class="analytics-card">

<h3>Pending Tasks</h3>

<p id="pendingTasks">0</p>

</div>

<div class="analytics-card">

<h3>Total Assignments</h3>

<p id="totalAssignments">0</p>

</div>

</div>


<div class="analytics-progress">

<h2>Overall Progress</h2>

<progress
id="overallProgress"
value="0"
max="100">
</progress>

<p id="progressPercent">0%</p>

</div>


<div class="chart-card">

<h2>Completion Graph</h2>

<canvas id="completionChart"></canvas>

</div>


<div class="recent-card">

<h2>Recent Activity</h2>

<div id="recentActivity">

No activity yet.

</div>

</div>

</div>

</div>

<script src="analytics.js"></script>

</body>

</html>