
const now=new Date();

const month=now.toLocaleString("en-us",{month:"long"});
const day=now.getDate();
const year=now.getFullYear();
const currentPage=window.location.pathname.split("/").pop();
console.log(currentPage);

/*
document.getElementById("current-date-time").innerHTML=`${month} ${day} ${year}`;
*/
//const body=document.getElementById("body");

function generalTasks(){
  document.getElementById("assignmentTasks").style="display:none;"
  document.getElementById("weeklyProjectTasks").style="display:none";
  document.getElementById("generalTasks").style="display:grid;"

}
function assignmentTasks(){
    document.getElementById("weeklyProjectTasks").style="display:none";
  document.getElementById("generalTasks").style="display:none;"
  document.getElementById("assignmentTasks").style="display:grid;"

}
function weeklyProjectTasks(){
    document.getElementById("assignmentTasks").style="display:none";
  document.getElementById("generalTasks").style="display:none;"
  document.getElementById("weeklyProjectTasks").style="display:grid;"

}




document.getElementById("themes").addEventListener("click",()=>{
  document.body.classList.toggle("dark-mode");
  document.getElementById("side-page").classList.toggle("dark-mode");
});

const addTaskBtn=document.getElementById("addTasks");

//task addition and deletion
let tasks =  [];
loadTasks();


//fetch to pHp
/*function loadTasks(){
  fetch("getTasks.php")
  .then(response=>response.json())

  .then(data=>{

      tasks=data;

      taskRendering();

      taskProgress();

  })

  .catch(error=>console.log(error));


}
*/
function loadTasks(){


  console.log("loadTasks started");

  fetch("getTasks.php")

  .then(response => response.json())

  .then(data => {

      console.log("Data received from PHP:", data);

      console.log("Fetched data:", data);

      tasks = data;

      console.log("Tasks after assignment:", tasks);
      console.log("BEFORE taskRendering()");

      taskRendering();

      taskProgress();

  })

  .catch(error => console.log(error));

}
//making the addition of tasks much smother by adding tasks when the enter buttton is clicked rather than only when the 
if(window.location.pathname.split("/").pop()=="tasks.php"){
const taskAutoAdd=document.getElementById("task-name");
taskAutoAdd.addEventListener("keydown",function(event){
  if(event.key=="Enter"){
    addTasks();
  }
})

}
//task addition
if(window.location.pathname.split("/").pop()=="tasks.html"){
const task = document.getElementById("task-name").value; 
}  
function addTasks() {
    const task = document.getElementById("task-name").value.trim(); 
    if(task==""){
      alert("task name cannot be empty ")
      return ;
    } 
    if(editableIndex==null){  
      fetch("saveTask.php",{

        method:"POST",
    
        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },
    
        body:"title="+encodeURIComponent(task)
    
    })
    
    .then(response=>response.text())
    
    .then(data=>{
    
        console.log(data);
    
        loadTasks();
    
    
    });
    document.getElementById("task-name").value="";
document.getElementById("task-name").focus();

return;
  }else{
    tasks[editableIndex].title=task;
    editableIndex=null;
    document.getElementById("task-save").textContent="Save";
  }

    taskRendering();
    
    document.getElementById("task-name").value = "";
   document.getElementById("task-name").focus();
}

//rendering tasks depending on the page we are currently in 

 function taskRendering(){
  const currentPage=window.location.pathname.split("/").pop();

  console.log("taskRendering()", currentPage);

  
  if(currentPage=="tasks.php"){
    taskDisplay();
  //  checkboxFunction();
  }else if(currentPage=="dashboard.php"){
    HomeTaskDisplay();
  }
 }

//separated the display task that for duopedia.html and tasks.html because it js/browser can't refrence ids in different files via the same function
/*
function taskDisplay() {

  console.log("taskDisplay() called");

  const display = document.getElementById("task-display");

  console.log("display element:", display);

  console.log("tasks:", tasks);

  display.innerHTML = "<h2>TEST</h2>";

  tasks.forEach((task,index)=>{

      display.innerHTML += `
          <div>
              ${task.title}
          </div>
      `;

  });

}
*/
function taskDisplay() {
  console.log("taskDisplay() called");

  console.log(tasks);
    const display = document.getElementById("task-display");
    display.innerHTML = "";
    tasks.forEach((task,index) => {   
       
        display.innerHTML += `
            <div class="task" style="display:grid;
            grid-template-columns:1px 200px 70px 70px;
            margin-top:30px;
            gap:30px;
            ">
                <input id="check-box-input" style="cursor:pointer;" type="checkbox"
                onchange="toggleTask(${index})"
                 ${task.completed==1?"checked":"" }>
                <span style="font-size:20px, margin-top:20px;">${task.title}</span>
                <button id="editTasks" onclick="editTask(${index});">EDIT</button>
                <button id="delete"                             
                onclick="deleteTask(${task.id});">DELETE</button>
            </div>
        `;
        
  
});
}

//task display in homepage

function HomeTaskDisplay(){
  const mainDisplayTask=document.getElementById("HomeTasks");

     mainDisplayTask.innerHTML="";
   
     const x=0;
     tasks.forEach(task=>{
      mainDisplayTask.innerHTML+=
      `
      <span class="${task.completed?"done":""}">${task.title} ,</span>
      `;
      });
     
    }

//task deletion
function deleteTask(id){

  console.log("Deleting id:", id);

  fetch("deleteTask.php",{

      method:"POST",

      headers:{
          "Content-Type":"application/x-www-form-urlencoded"
      },

      body:"id="+encodeURIComponent(id)

  })

  .then(response=>response.text())

  .then(data=>{

      console.log("PHP says:", data);

      loadTasks();

  });

}
/*
function deleteTask(id){

  fetch("deleteTask.php",{

      method:"POST",

      headers:{
          "Content-Type":"application/x-www-form-urlencoded"
      },

      body:"id="+encodeURIComponent(id)

  })

  .then(response=>response.text())

  .then(data=>{

      console.log(data);

      loadTasks();

  });

}
*/
//the checkbox change
function toggleTask(index){
  tasks[index].completed=!tasks[index].completed;
  //localStorage.setItem("tasks",JSON.stringify(tasks));
 
  taskRendering();
}

//editing tasks that are already set
let editableIndex=null;

function editTask(index){
  editableIndex=index;

  document.getElementById("task-name").value=tasks[editableIndex].title;
  document.getElementById("task-save").textContent="Update";
  
}

//progressbar

taskProgress();

function taskProgress(){
  console.log("progrss bar method loaded succesfully!")
  let count=0;
  let total=0;
  tasks.forEach(task => {
    total++;
    if(task.completed==true){
      count++;
    }
  });
  let progress=(count*100)/total;
  if(window.location.pathname.split("/").pop()==="dashboard.php"){
    console.log("in dashboard.php")
  const progressBar=document.getElementById("prog-barId");
  progressBar.value=progress;
  }
}


console.log("Assignment.js loaded");
//Assignment.html


//assgnDisplay();
 // assgns.splice(0,assgns.length);


  let assgnss = [];
  //================== ASSIGNMENTS ==================//

let assignments = [];

// Load assignments when the page loads
loadAssignments();

function loadAssignments(){

    console.log("Loading assignments...");

    fetch("getAssignments.php")

    .then(response => response.json())

    .then(data => {

        console.log("Assignments received:", data);

        assignments = data;

        assgnDisplay();

    })

    .catch(error => console.log(error));

}


function assgnFunction(){

    const assgnLabel = document.getElementById("assignName").value.trim();
    const assgnDate = document.getElementById("assignDate").value;
    const assgnIntensity = document.getElementById("assignIntensity").value;

    let todayDate = new Date();
    let dueDate = new Date(assgnDate);

    let daysToDueDate = (dueDate - todayDate)/(1000*60*60*24);

    if(daysToDueDate < 2){
        daysToDueDate = Math.trunc(daysToDueDate*10)/10;
    }else{
        daysToDueDate = Math.trunc(daysToDueDate);
    }

    fetch("Assignment.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        "assignLabel="+encodeURIComponent(assgnLabel)+
        "&assignDate="+encodeURIComponent(assgnDate)+
        "&assignIntensity="+encodeURIComponent(assgnIntensity)+
        "&daysToDueDate="+encodeURIComponent(daysToDueDate)

    })

    .then(response=>response.text())

    .then(data=>{

        console.log("PHP:",data);

        // Clear the form
        document.getElementById("assignName").value="";
        document.getElementById("assignDate").value="";
        document.getElementById("assignIntensity").value="";

        document.getElementById("assignAddition").style.display="none";

        // Reload assignments from the database
        loadAssignments();

    })

    .catch(error=>console.log(error));

}


function assgnDisplay(){
  console.log("start Displaying assignments...");
  console.log(assgnss);
    let html = `
        <span class="new"><strong>TASK</strong></span>
        <span class="new"><strong>DUE DATE</strong></span>
        <span class="new"><strong>INTENSITY</strong></span>
        <span class="new"><strong>DAYS LEFT</strong></span>
    `;

    assignments.forEach((asgn)=>{

        html += `
            <span>${asgn.assgn}</span>
            <span>${asgn.dueDate}</span>
            <span>${asgn.intensity}</span>
            <span>${asgn.daysLeft}</span>
        `;

    });

    document.getElementById("assignDisplay").innerHTML = html;
    console.log("end Displaying assignments...");
    console.log(assgnss);
}


function assgnAddDisplay(){

    document.getElementById("assignAddition").style.display="grid";

}


function assgnCancel(){

    document.getElementById("assignAddition").style.display="none";

}
/*
  // All assignment functions go here


//console.log(assgnss);
function assgnFunction(){

  const assgnLabel = document.getElementById("assignName").value.trim();
  const assgnDate = document.getElementById("assignDate").value;
  const assgnIntensity = document.getElementById("assignIntensity").value;

  let todayDate = new Date();
  let dueDate = new Date(assgnDate);

  let daysToDueDate = (dueDate - todayDate)/(1000*60*60*24);

  if(daysToDueDate < 2){
      daysToDueDate = Math.trunc(daysToDueDate*10)/10;
  }else{
      daysToDueDate = Math.trunc(daysToDueDate);
  }

  fetch("Assignment.php",{

      method:"POST",

      headers:{
          "Content-Type":"application/x-www-form-urlencoded"
      },

      body:
      "assignLabel="+encodeURIComponent(assgnLabel)+
      "&assignDate="+encodeURIComponent(assgnDate)+
      "&assignIntensity="+encodeURIComponent(assgnIntensity)+
      "&daysToDueDate="+encodeURIComponent(daysToDueDate)

  })

  .then(response=>response.text())

  .then(data=>{

      console.log(data);

      // Temporary display until we load from the database
      assgnss.push({
          label:assgnLabel,
          dates:assgnDate,
          intensity:assgnIntensity,
          daysLeft:daysToDueDate
      });

      assgnDisplay();

  })

  .catch(error=>console.log(error));

}

function assgnDisplay(){

  let html = `
      <span class="new">TASK</span>
      <span class="new">DUE DATE</span>
      <span class="new">INTENSITY</span>
      <span class="new">DAYS LEFT</span>
  `;

  assgnss.forEach((asgn)=>{

      html += `
          <span>${asgn.label}</span>
          <span>${asgn.dates}</span>
          <span>${asgn.intensity}</span>
          <span>${asgn.daysLeft}</span>
      `;

  });

  document.getElementById("assignDisplay").innerHTML = html;

  document.getElementById("assignAddition").style.display = "none";

}*/
/*
function assgnAddDisplay(){
 //document.body.classList.toggle("bodyBackgroundSwitch");
 document.getElementById("assignAddition").style.display="grid";

}
*/
/*
function assgnFunction(){
  const assgnLabel=document.getElementById("assignName").value.trim();
  console.log(assgnLabel);
  const assgnDate=document.getElementById("assignDate").value;
  const assgnIntensity=document.getElementById("assignIntensity").value;
  let todayDate = new Date();
  let dueDate = new Date(asgn.dates);

  let daysToDueDate =
      (dueDate - todayDate)/(1000*60*60*24);

  if(daysToDueDate < 2){
      daysToDueDate = Math.trunc(daysToDueDate*10)/10;
  }else{
      daysToDueDate = Math.trunc(daysToDueDate);
  }
  fetch("Assignment.php",{
    method:"POST",
     headers:{
      "Content-Type":"application/x-www-form-urlencoded"
     },
     body:"assignLabel="+encodeURIComponent(assgnLabel)+"&assignDate="+encodeURIComponent(assgnDate)+
     "&assignIntensity="+encodeURIComponent(assgnIntensity)+
     "&daysToDueDate="+encodeURIComponent(daysToDueDate)
})

.then(response=>response.text())
.then(data=>{
  console.log(data);
})
  console.log("x");
  /*
  assgnss.push({label:assgnLabel,
   dates:assgnDate,
   intensity:assgnIntensity
  })
 
  //localStorage.setItem("assgnss",JSON.stringify(assgnss));
  console.log("y");
  assgnDisplay(assgnLabel,assgnDate,assgnIntensity);
  console.log("z");
  console.log("assgnFunction() complete")
}
*/
//displaying assgnments
/*
function assgnDisplay(assgnLabel,assgnDate,assgnIntensity){
  let html="";
  
  html=`
     <span>TASK</span> 
        <span>DUE DATE</span>
        <span>INTENSITY</span>
        <span>DAYS LEFT</span>
        
  `;
  let daysToDueDate;
  assgnss.forEach((asgn,index)=>{
    let todayDate=new Date();
    let dueDate=new Date(asgn.dates);
   daysToDueDate=dueDate-todayDate;
   daysToDueDate=daysToDueDate/(1000*60*60*24);
   if(daysToDueDate<2){
   daysToDueDate=Math.trunc(daysToDueDate*10)/10;
   }else if(daysToDueDate>1){
    daysToDueDate=Math.trunc(daysToDueDate);
   }
   console.log("daysToDueDate: "+daysToDueDate);

  html+=`
  
  <span>${asgn.label}</span> 
  
  <span>${asgn.dates}</span>
  <span>${asgn.intensity}</span>
  <span>${daysToDueDate}</span>
  `;
 })
 console.log(html);
 console.log("a");
 document.getElementById("assignDisplay").innerHTML= html;
 document.getElementById("assignAddition").style.display="none";
 console.log("a");

}

function assgnDisplay(){

  let html = `
      <span class="new">TASK</span>
      <span class="new">DUE DATE</span>
      <span class="new">INTENSITY</span>
      <span class="new">DAYS LEFT</span>
  `;

  assgnss.forEach((asgn)=>{



      html += `
          <span>${asgn.label}</span>
          <span>${asgn.dates}</span>
          <span>${asgn.intensity}</span>
          <span>${daysToDueDate}</span>
      `;

  });

  document.getElementById("assignDisplay").innerHTML = html;

  document.getElementById("assignAddition").style.display = "none";
}
//save and cancel buttons
function assgnCancel(){
  document.getElementById("assignAddition").style.display="none";
}
*/