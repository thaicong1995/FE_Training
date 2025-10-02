var todolist =[];
var index = 0;
var ipTodo = document.getElementById('form-input');
var wrapper = document.getElementById('container-item');
function addToDo(){
    if (ipTodo.value.trim() === "") {
        alert("input value")
        return;
    }

    var todo ={
        id : index,
        name : ipTodo
        }
    index++;
    todo.id = index;
    todo.ipTodo = ipTodo.value;
    todolist.push (todo)
    console.log(ipTodo.value);

    renderToDoItem() ;

}


function removeToDo(itemId){
    const index = todolist.findIndex(item => item.id === itemId);

     if (index !== -1) {
        todolist.splice(index, 1);
    }
    renderToDoItem() ;
}


function renderToDoItem() {
   wrapper.innerHTML = "";
    let counter = 1;
   todolist.forEach(item =>
    {       
            var li = document.createElement('li');
            li.id = `wraper-item-${item.id}`;
            li.draggable = "true";
            li.ondragover = "handleDragOver(event)"; 
            li.ondrop = "handleDrop(event)";      
            li.ondragstart = "handleDragStart(event)"; 
            li.innerHTML = `
            <div id="item" class="colcr">
                <div id="control">
                    <span id="id-item-${item.id}"> ${counter++}. ${item.ipTodo}</span>
                
                </div>
                <div class="icon-action">
                    <a id="btn" onclick="removeToDo(${item.id})">
                        <i class="fa-solid fa-trash"></i>
                    </a>
                </div>
            </div>
    `;
       wrapper.appendChild(li); 
    }
   )
}


