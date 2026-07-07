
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

document.getElementById("themes").addEventListener("click",()=>{
  document.body.classList.toggle("dark-mode");
  document.getElementById("side-page").classList.toggle("dark-mode");
});

const addTaskBtn=document.getElementById("addTasks");

//task addition and deletion
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
taskRendering();

//making the addition of tasks much smother by adding tasks when the enter buttton is clicked rather than only when the 
if(window.location.pathname.split("/").pop()=="tasks.html"){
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
    tasks.push(
      {title:task,
      completed:false
    });
  }else{
    tasks[editableIndex].title=task;
    editableIndex=null;
    document.getElementById("task-save").textContent="Save";
  }
    localStorage.setItem("tasks",JSON.stringify(tasks));
    taskRendering();
    
    document.getElementById("task-name").value = "";
   document.getElementById("task-name").focus();
}

//rendering tasks depending on the page we are currently in 

 function taskRendering(){
  const currentPage=window.location.pathname.split("/").pop();
  if(currentPage=="tasks.html"){
    taskDisplay();
  //  checkboxFunction();
  }else if(currentPage=="DuoPeaidia.html"){
    HomeTaskDisplay();
  }
 }

//separated the display task that for duopedia.html and tasks.html because it js/browser can't refrence ids in different files via the same function

function taskDisplay() {
    const display = document.getElementById("task-display");
    display.innerHTML = "";
    tasks.forEach((task,index) => {   
       
        display.innerHTML += `
            <div class="task" style="display:grid;
            grid-template-columns:25px 200px 70px 70px;
            margin-top:30px;
            gap:30px;
            ">
                <input id="check-box-input" style="cursor:pointer;" type="checkbox"
                onchange="toggleTask(${index})"
                 ${task.completed?"checked":"" }>
                <span style="font-size:20px, margin-top:20px;">${task.title}</span>
                <button id="editTasks" onclick="editTask(${index});">EDIT</button>
                <button id="delete"                             
                onclick="deleteTask(${index});">DELETE</button>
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
function deleteTask(index){

  tasks.splice(index,1);
  localStorage.setItem("tasks",JSON.stringify(tasks));
  taskRendering();
}

//the checkbox change
function toggleTask(index){
  tasks[index].completed=!tasks[index].completed;
  localStorage.setItem("tasks",JSON.stringify(tasks));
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
  if(window.location.pathname.split("/").pop()==="DuoPeaidia.html"){
    console.log("in DuoPeaidia.html")
  const progressBar=document.getElementById("prog-barId");
  progressBar.value=progress;
  }
}

//Assignment.html

  let assgnss=JSON.parse(localStorage.getItem("assgnss")) || [];
assgnDisplay();
 // assgns.splice(0,assgns.length);

console.log(assgnss);
function assgnAddDisplay(){
 //document.body.classList.toggle("bodyBackgroundSwitch");
 document.getElementById("assignAddition").style.display="grid";

}

function assgnFunction(){
  const assgnLabel=document.getElementById("assignName").value;
  console.log(assgnLabel);
  const assgnDate=document.getElementById("assignDate").value;
  const assgnIntensity=document.getElementById("assignIntensity").value;
 
  assgnss.push({label:assgnLabel,
   dates:assgnDate,
   intensity:assgnIntensity
  })
 
  localStorage.setItem("assgnss",JSON.stringify(assgnss));
  assgnDisplay(assgnLabel,assgnDate,assgnIntensity);
}

//displaying assgnments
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
   console.log(daysToDueDate);
  html+=`
  
  <span>${asgn.label}</span> 
  
  <span>${asgn.dates}</span>
  <span>${asgn.intensity}</span>
  <span>${daysToDueDate}</span>
  `;
 })
 document.getElementById("Assignment-middle").innerHTML=html;
 document.getElementById("assignAddition").style.display="none";


}

//save and cancel buttons
function assgnCancel(){
  document.getElementById("assignAddition").style.display="none";
}