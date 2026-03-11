function addTask(){

    let input = document.getElementById("taskInput");
    let taskText = input.value;
    
    /*Funcion de escritura en el cuadro de texto*/
    if(taskText === ""){
    alert("Escribe una tarea");
    return;
    }
    
    let li = document.createElement("li");

    /*creacion de checkbox */
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.onclick = function(){
    li.classList.toggle("completed");
    };

    let span = document.createElement("span");
    span.textContent = taskText;
    
    /*Boton de agrgegar y eliminar*/
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    
    deleteBtn.onclick = function(){
    li.remove();
    };
    
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    
    document.getElementById("taskList").appendChild(li);
    
    input.value = "";
    
}

/*Agrega tareas con enter*/
document.getElementById("taskInput").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
    addTask();
}
});

/*borrar todo */
function clearTasks(){
    document.getElementById("taskList").innerHTML = "";
}
    