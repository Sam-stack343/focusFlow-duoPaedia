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
    <title>DuoPeidia</title>
    <link rel="stylesheet" href="DuoPaedia.css">
    
  </head>

  <body>
    <div class="topMenu">
      <span class="top-components" class="left-side">
        <button class="top-components" id="hamburger-icon">&#9776; </button><span> Dashbo...  </span>
        
      </span>
  <span class="top-components" id="title">
    <h3>DuoPaedia</h3>
  </span>
      <span class="right-side">
        <span><button class="top-components" id="themes">Dark and light mode</button></span>
        
      </span>
      <span class="top-components" class="account-icon">
        <h5>AccIcon</h5>
      </span>
    </div>

  <div class="page">
    <div class="side-page" id="side-page" >
     
      <div class="dash-board" id="home">
        <a href="dashboard.php" >Home </a>
      </div>     
    
      <div class="dash-board" id="task-dashboard"><a href="tasks.php">Tasks</a> </div>

    <div class="dash-board"><a href="analytics.php">Analytics</a></div>

      <div class="dash-board" id="asgn"><a  href="profile.php">Settings</a></div>

    
     </div>

     <div class="main-page">
      <div id="tasks" class="main-page-components">
        
        <br >
        <span style="font-size: larger; font-weight: bolder;margin-bottom: 0PX;align-items: center;">TODAY'S TASKS</span>
      
        <br><br>
        <div id="HomeTasks">
          <input type="checkbox" id="checkbox-id">
          <span id="schedule">scheduled tasks for the day</span>
        
        </div>
       
      </div>
      <div id="assign" class="main-page-components">
        <br>
          Upcoming Assignments
        <br>
        <br>
        <span id="asgn">upcomig Assignments and their due dates</span>
      </div>
      <div id="streaks" class="main-page-components">
        <br>
        Streaks
        <div>
          <img class="streakImg" src="66428163249756201.jpg" alt="streak">
          <span class="streak-counter">14</span>
        </div>
        
     
      </div>
      <div id="prog-bar" class="main-page-components">
        <br>
       Tasks Progress Bar
        <div >
          <progress id="prog-barId" class="progress-bar" max="100" value="20"></progress>
        </div>
      </div>
     </div>
     
  </div>
   
  <script src="DuoPaedia.js?v=2"></script>
  <script  src="progressBar.js"></script>
  </body>
</html>
