var todolist = [];
var index = 0;
var ipTodo = document.getElementById('form-input');
var wrapper = document.getElementById('container-item');
var draggedItemId = null;

ipTodo.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        addToDo();
    }
});

function localStorage (){
    todolist = localStorage.getItem('list_todo');
    if (todolist !== null){
        return todolist;
    }
    return null;
}

function addToDo() {
    if (ipTodo.value.trim() === "") {
        alert("input value");
        return;
    }
    if (isDuplicate(ipTodo.value)) {
        alert("Item đã tồn tại!");
        return;
    }
    var todo = {
        id: ++index,
        ipTodo: ipTodo.value
    };
    todolist.push(todo);
    ipTodo.value = "";
    renderToDoItem();
    localStorage.setItem('list_todo', JSON.stringify(todolist))
}

function removeToDo(itemId) {
    const idx = todolist.findIndex(item => item.id === itemId);
    if (idx !== -1) {
         todolist.splice(idx, 1);
    }
        
    renderToDoItem();
}

function renderToDoItem() {
    wrapper.innerHTML = "";
    let counter = 1;
    todolist.forEach(item => {
        var li = document.createElement('li');
        li.id = `wraper-item-${item.id}`;
        li.draggable = true;
        li.addEventListener("dragover", handleDragOver);
        li.addEventListener("drop", handleDrop);
        li.addEventListener("dragstart", handleDragStart);

        li.innerHTML = `
            <div id="item" class="colcr" title="${item.ipTodo}">
                <div id="control">
                    <span id="id-item-${item.id}">${counter++}. ${item.ipTodo}</span>
                </div>
                <div class="icon-action">
                    <a id="btn" onclick="removeToDo(${item.id})">
                        <i class="fa-solid fa-trash"></i>
                    </a>
                </div>
            </div>
        `;
        wrapper.appendChild(li);
    });
}

function isDuplicate(value) {
    return todolist.some(item => item.ipTodo.toLowerCase() === value.toLowerCase());
}

function handleDragStart(e) {
    draggedItemId = e.currentTarget.id;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", draggedItemId);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
}

function handleDrop(e) {
    e.preventDefault();
    const droppedItemId = e.dataTransfer.getData("text/plain");
    const draggedEl = document.getElementById(droppedItemId);
    const targetEl = e.currentTarget;
    if (draggedEl && targetEl && draggedEl !== targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const offset = e.clientY - rect.top;
        if (offset < rect.height / 2) {
            targetEl.parentNode.insertBefore(draggedEl, targetEl);
        } else {
            targetEl.parentNode.insertBefore(draggedEl, targetEl.nextSibling);
        }
        updateTodo();
    }
}

function updateTodo() {
    const newOrder = [];
    const lis = wrapper.querySelectorAll("li");
    let counter = 1;
    lis.forEach(li => {
        const itemId = parseInt(li.id.replace("wraper-item-", ""));
        const item = todolist.find(t => t.id === itemId);
        if (item) {
            newOrder.push(item);
            li.querySelector(`#id-item-${item.id}`).textContent = `${counter++}. ${item.ipTodo}`;
        }
    });
    todolist = newOrder;
}
