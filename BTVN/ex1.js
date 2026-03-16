const todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

const todoList = document.getElementById("todoList");

function renderTodos(list) {
  todoList.innerHTML = "";

  list.forEach(todo => {
    const li = document.createElement("li");
    li.textContent = todo.task;
    todoList.appendChild(li);
  });
}

window.onload = function () {

  renderTodos(todos);

if (!localStorage.getItem("myTodos")) {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  }

};