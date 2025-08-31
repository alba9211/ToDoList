const form = document.getElementById("form");
const input = document.getElementById("input");
const tasksList = document.querySelector(".tasks__list");
const tasksEmpty = document.querySelector(".tasks__empty");
const button = document.querySelector(".todo-form__submit");
const countAll = document.querySelector(
  ".task-stats__item--all .task-stats__count"
);
const countDone = document.querySelector(
  ".task-stats__item--done .task-stats__count"
);

let tasksData = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasksOnLoad() {
  countAll.innerText = tasksData.length;
  countDone.innerText = tasksData.filter((t) => t.done).length;
  if (tasksData.length === 0) {
    tasksEmpty.style.display = "block";
  }

  if (tasksData.length > 0) {
    tasksEmpty.style.display = "none";

    tasksData.forEach((task) => {
      tasksList.append(createTask(task));
    });
  }
}

function saveTasks() {
  return localStorage.setItem("tasks", JSON.stringify(tasksData));
}

function filtersTask() {
  const filters = document.querySelector(".task-filters__inner");
  return filters.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      // убрать класс у всех кнопок
      filters
        .querySelectorAll("button")
        .forEach((btn) => btn.classList.remove("btn-active"));
      // добавить класс на текущую
      e.target.classList.add("btn-active");

      const allTasks = document.querySelectorAll(".task");
      allTasks.forEach((task) => {
        if (e.target.innerText === "Все") {
          task.style.display = "block";
        }

        if (e.target.innerText === "Активные") {
          if (task.classList.contains("task--checked")) {
            task.style.display = "none";
          } else {
            task.style.display = "block";
          }
        }

        if (e.target.innerText === "Завершенные") {
          if (!task.classList.contains("task--checked")) {
            task.style.display = "none";
          } else {
            task.style.display = "block";
          }
        }
      });
    }
  });
}

function deleteTask(element) {
  const btnRemove = element.querySelector(".task__remove");
  btnRemove.addEventListener("click", function () {
    let newTasksData = tasksData.filter(
      (task) => task.id !== Number(element.dataset.id)
    );
    tasksData = newTasksData;
    countAll.innerText = tasksData.length;
    saveTasks();
    element.remove();
    if (countAll.innerText === "0") {
      tasksEmpty.style.display = "block";
    }
    if (element.classList.contains("task--checked")) {
      countDone.innerText = tasksData.filter((t) => t.done).length;
    }
  });
}

function createTask(newTaskObj) {
  const div = document.createElement("div");
  div.dataset.id = newTaskObj.id;
  div.className = "task";
  div.innerHTML = `<span class="task__done"></span>
  <p class="task__text"> ${newTaskObj.text} </p>
  <img src="assets/trash.svg" alt="Удалить" class="task__remove">`;
  // Удаление задачи
  deleteTask(div);

  // Выполнение задачи
  const doneTask = div.querySelector(".task__done");
  doneTask.addEventListener("click", function () {
    div.classList.toggle("task--checked");
    doneTask.classList.toggle("done-checked");

    if (div.classList.contains("task--checked")) {
      newTaskObj.done = true;
      countDone.innerText = tasksData.filter((t) => t.done).length;
    } else {
      newTaskObj.done = false;
      countDone.innerText = tasksData.filter((t) => t.done).length;
    }
    saveTasks();
  });

  if (newTaskObj.done) {
    div.classList.add("task--checked");
    doneTask.classList.add("done-checked");
  } else {
    div.classList.remove("task--checked");
    doneTask.classList.remove("done-checked");
  }
  return div;
}

filtersTask();
renderTasksOnLoad();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  // Проверяем валидность ввода
  if (!input.value.trim()) {
    button.disabled = false;
    return;
  }
  tasksEmpty.style.display = "none";
  // Создаем задачу
  const newTaskObj = {
    id: Date.now(),
    text: input.value,
    done: false,
  };
  tasksData.push(newTaskObj);
  saveTasks();
  tasksList.append(createTask(newTaskObj));
  // Обновляем счётчик
  countAll.innerText = tasksData.length;
  countDone.innerText = tasksData.filter((t) => t.done).length;
  input.value = "";
});
