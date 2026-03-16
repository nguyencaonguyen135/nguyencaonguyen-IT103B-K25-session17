const initialTodos = [
{ id: 1, task: "Mua bánh chưng", done: false },
{ id: 2, task: "Dọn nhà đón Tết", done: false },
{ id: 3, task: "Gói bánh chưng", done: false },
{ id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
{ id: 5, task: "Mua phong bao lì xì", done: false },
{ id: 6, task: "Chuẩn bị mâm ngũ quả", done: false }
];

const todoList = document.getElementById("todoList");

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
<div class="circle">${todo.done ? "✓" : ""}</div>
<span class="task">${todo.task}</span>
`;

div.addEventListener("click",()=>{

todos[index].done = !todos[index].done;

saveTodos();

renderTodos();

});

todoList.appendChild(div);

});

}


window.onload = function(){

loadTodos();

renderTodos();

};