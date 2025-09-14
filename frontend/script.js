const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

async function loadTodos() {
  const res = await fetch("/api/todos");
  const todos = await res.json();
  list.innerHTML = "";
  todos.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${t.text}</span>
      <button onclick="deleteTodo(${i})">❌</button>
    `;
    list.appendChild(li);
  });
}

async function addTodo() {
  const text = input.value;
  if (!text) return;
  await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  input.value = "";
  loadTodos();
}

async function deleteTodo(id) {
  await fetch(`/api/todos/${id}`, { method: "DELETE" });
  loadTodos();
}

addBtn.addEventListener("click", addTodo);
window.onload = loadTodos;
