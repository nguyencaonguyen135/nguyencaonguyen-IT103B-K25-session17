const initialTodos = [
{ id: 1, task: "Mua bánh chưng", done: true },
{ id: 2, task: "Dọn nhà đón Tết", done: true },
{ id: 3, task: "Gói bánh chưng", done: false },
{ id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
{ id: 5, task: "Mua phong bao lì xì", done: false },
{ id: 6, task: "Chuẩn bị mâm ngũ quả", done: false }
];

const todoList = document.getElementById("todoList");
const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");

let todos;


function loadTodos(){

const data = localStorage.getItem("myTodos");

if(data){
todos = JSON.parse(data);
}else{
todos = initialTodos;
localStorage.setItem("myTodos", JSON.stringify(todos));
}

}


function saveTodos(){
localStorage.setItem("myTodos", JSON.stringify(todos));
}

function renderTodos(){

todoList.innerHTML = "";

todos.forEach((todo,index)=>{

const div = document.createElement("div");
div.classList.add("todo-item");

if(todo.done){
div.classList.add("done");
}

div.innerHTML = `
<div class="todo-left">
<div class="circle">${todo.done ? "✓" : ""}</div>
<span class="task">${todo.task}</span>
</div>

<button class="delete-btn">🗑️</button>
`;


div.querySelector(".todo-left").addEventListener("click",()=>{

todos[index].done = !todos[index].done;

saveTodos();
renderTodos();

});


div.querySelector(".delete-btn").addEventListener("click",()=>{

const confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này?");

if(confirmDelete){

todos.splice(index,1);

saveTodos();
renderTodos();

}

});

todoList.appendChild(div);

});

}

function addTodo(){

const text = input.value.trim();

if(text === ""){
alert("Vui lòng nhập công việc");
return;
}

const newTodo = {
id: Date.now(),
task: text,
done: false
};

todos.push(newTodo);

saveTodos();
renderTodos();

input.value = "";

}


addBtn.addEventListener("click",addTodo);

input.addEventListener("keypress",(e)=>{

if(e.key === "Enter"){
addTodo();
}

});


window.onload = function(){

loadTodos();
renderTodos();

};