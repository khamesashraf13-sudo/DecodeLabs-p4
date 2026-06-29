// ---- Theme toggle ----
const themeBtn = document.querySelector(".js-theme-toggle");

// load saved preference if there is one
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeBtn.textContent = "☀️ Light Mode";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});


// ---- Click counter ----
let count = 0;
const countDisplay = document.getElementById("countDisplay");

function renderCount() {
  countDisplay.textContent = count;
}

document.querySelector(".js-increment").addEventListener("click", () => {
  count++;
  renderCount();
});

document.querySelector(".js-decrement").addEventListener("click", () => {
  count--;
  renderCount();
});

document.querySelector(".js-reset").addEventListener("click", () => {
  count = 0;
  renderCount();
});


// ---- FAQ accordion ----
const faqButtons = document.querySelectorAll(".js-faq-toggle");

faqButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    item.classList.toggle("is-open");
  });
});


// ---- To-do list ----
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "✕";
  removeBtn.className = "remove-btn";

  li.appendChild(span);
  li.appendChild(removeBtn);
  todoList.appendChild(li);

  // mark as done on click
  span.addEventListener("click", () => {
    li.classList.toggle("is-done");
  });

  // remove item
  removeBtn.addEventListener("click", () => {
    li.remove();
  });

  todoInput.value = "";
  todoInput.focus();
}

document.querySelector(".js-add-todo").addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});
