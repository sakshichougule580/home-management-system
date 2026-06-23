let tasks =
JSON.parse(
localStorage.getItem(
"tasks"
)
) || [];

render();

function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function addTask(){

let input =
document.getElementById(
"taskInput"
);

let value =
input.value.trim();

if(value===""){

alert(
"Enter task"
);

return;

}

tasks.push({

text:value,

done:false

});

input.value="";

save();

render();

}

function toggleTask(index){

tasks[index].done =
!tasks[index].done;

save();

render();

}

function deleteTask(index){

tasks.splice(
index,
1
);

save();

render();

}

function render(){

let list =
document.getElementById(
"taskList"
);

list.innerHTML="";

let completed=0;

tasks.forEach(
(task,index)=>{

if(task.done)
completed++;

let li=
document.createElement(
"li"
);

li.innerHTML=
`

<span class="${
task.done
?
"done"
:
""
}">
${task.text}
</span>

<div class="actions">

<button
class="complete"

onclick=
"toggleTask(${index})">

${
task.done
?
"Undo"
:
"Done"
}

</button>

<button
class="delete"

onclick=
"deleteTask(${index})">

Delete

</button>

</div>

`;

list.appendChild(
li
);

}
);

document.getElementById(
"total"
).innerText=
tasks.length;

document.getElementById(
"completed"
).innerText=
completed;

}
