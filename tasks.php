<?php

session_start();
//echo $_SESSION["user_id"];
//echo $_SESSION["username"];

if(!isset($_SESSION["user_id"])){
    header("Location: login.html");
    exit();
}

?>

<html>

<head>
  <title>DuoPaedia</title>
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

    <div class="dash-board" id="asgn"><a  href="profile.php">Profile</a></div>

 
   </div>


   <div class="main-page">
<div class="taskTypes" id="taskTypesId">

<button class="taskTypesSpan" onclick="generalTasks()">General Tasks</button>
<button class="taskTypesSpan" onclick="assignmentTasks()">Assignments</button>
<button class="taskTypesSpan" onclick="weeklyProjectTasks()">weeklyProject</button>

</div>

  <div id="generalTasks">
    <div id="adding-Tasks">
    <button class="AddButtons" id="addTasks">&#43; Add tasks</button>
      <p>Task name</p>
      <input type="text" name="" id="task-name">
      
     <button onclick="addTasks()" id="task-save" class="AddButtons">save</button>
    </div>

    <div id="task-display">

    </div>
  </div>
  
 

  <div id="assignmentTasks">
    <div id="Assignment-top">
      <button id="assignmentAddition" class="AddButtons" onclick="assgnAddDisplay()" >
        + New Assignment
      </button>
    </div>
    <div id="assignAddition">
      <p>Enter the assignment label</p>
      <input id="assignName" type="text">
      <p>Enter/Choose the Assignment due date</p>
      <input id="assignDate" type="date">
      <p>Enter the assignment intensity i.e;high,low or medium</p>
      <input id="assignIntensity" type="text">
      <div>
        <button class="AddButtons" onclick="assgnCancel()">CANCEL</button>
      <button class="AddButtons" onclick=" assgnFunction()">SAVE</button>
      </div>

      
    </div>
    <div id="assignDisplay">

      </div>
</div>

 <div id="weeklyProjectTasks">
    <div id="adding-Tasks">
    <button class="AddButtons" id="addTasks">&#43; Add Project</button>
      <p>Project name</p>
      <input type="text" name="" id="task-name">
      
     <button onclick="addTasks()" id="task-save" class="AddButtons">save</button>
    </div>

    <div id="projectDisplay">

    </div>
  </div>
  
 </div>

  
 <script src="DuoPaedia.js?v=2"></script>
  </body>
</html>