let hour = new Date().getHours();
let greeting;

if (hour < 12) {
  greeting = "Good Morning";
} else if (hour < 17) {
  greeting = "Good Afternoon";
} else {
  greeting = "Good Evening";
}

document.getElementById("greeting").textContent = greeting + "! Welcome to my website.";


// ---------- 2. Today's day using switch ----------
let dayNumber = new Date().getDay();
let dayName;

switch (dayNumber) {
  case 0:
    dayName = "Sunday";
    break;
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  default:
    dayName = "Saturday";
}

document.getElementById("today").textContent = "Today is " + dayName;


// ---------- 3. Skills list using array + for loop ----------
const skills = [
  "How the Internet and WWW work",
  "HTML Tags, Lists, Tables and Forms",
  "Semantic HTML",
  "CSS Selectors, Colors and Typography",
  "JavaScript Variables and Data Types",
  "Conditionals and Loops",
  "Functions and Arrow Functions",
  "Arrays and Objects",
  "DOM and Events",
  "Form Validation and localStorage"
];

const skillList = document.getElementById("skillList");

for (let i = 0; i < skills.length; i++) {
  let li = document.createElement("li");
  li.textContent = skills[i];
  skillList.appendChild(li);
}

document.getElementById("skillCount").textContent = skills.length;

// array methods: filter and map
let longSkills = skills.filter(function (s) {
  return s.length > 30;
});
let shortNames = skills.map((s) => s.split(" ")[0]);   // arrow function

document.getElementById("skillSummary").textContent =
  longSkills.length + " topics have long names. First words: " + shortNames.slice(0, 4).join(", ") + "...";


// ---------- 4. Projects using array of objects ----------
const projects = [
  { title: "CubeGuard", type: "Ideathon", status: "Submitted" },
  { title: "Health Copilot", type: "Hackathon", status: "Completed" },
  { title: "My First Website", type: "Course Project", status: "In Progress" }
];

const projectBox = document.getElementById("projectBox");

// forEach (higher order function)
projects.forEach(function (project) {
  projectBox.innerHTML += `
    <div class="card">
      <h3>${project.title}</h3>
      <p>Type: ${project.type}</p>
      <p>Status: ${project.status}</p>
    </div>
  `;
});


// ---------- 5. Dark mode button + localStorage ----------
const themeBtn = document.getElementById("themeBtn");

function setTheme(mode) {
  if (mode === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light Mode";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Dark Mode";
  }
  localStorage.setItem("theme", mode);
}

// load the saved theme when page opens
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  setTheme("dark");
}

themeBtn.addEventListener("click", function () {
  let isDark = document.body.classList.contains("dark");
  setTheme(isDark ? "light" : "dark");   // ternary operator
});


// ---------- 6. Counter using a closure ----------
function makeCounter() {
  let count = 0;   // private variable, only the functions below can use it

  return {
    increase: function () { count++; return count; },
    decrease: function () { count--; return count; },
    reset: function () { count = 0; return count; }
  };
}

const counter = makeCounter();
const countValue = document.getElementById("countValue");

document.getElementById("plusBtn").addEventListener("click", function () {
  countValue.textContent = counter.increase();
});
document.getElementById("minusBtn").addEventListener("click", function () {
  countValue.textContent = counter.decrease();
});
document.getElementById("resetBtn").addEventListener("click", function () {
  countValue.textContent = counter.reset();
});


// ---------- 7. Calculator using operators + try...catch ----------
function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        throw new Error("Cannot divide by zero");
      }
      return a / b;
    case "%":
      return a % b;
    default:
      throw new Error("Unknown operator");
  }
}

document.getElementById("calcBtn").addEventListener("click", function () {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;
  let op = document.getElementById("operator").value;
  let resultBox = document.getElementById("calcResult");

  try {
    if (n1 === "" || n2 === "") {
      throw new Error("Please enter both numbers");
    }
    // Number() changes the string into a number (type coercion)
    resultBox.textContent = calculate(Number(n1), Number(n2), op);
  } catch (error) {
    resultBox.textContent = error.message;
  }
});


// ---------- 8. Text tool using string methods ----------
document.getElementById("textBtn").addEventListener("click", function () {
  let text = document.getElementById("textInput").value.trim();
  let output = document.getElementById("textOutput");
  output.innerHTML = "";

  if (text === "") {
    output.innerHTML = "<li>Please type some text first.</li>";
    return;
  }

  // count vowels using for...of loop
  let vowels = 0;
  for (let ch of text.toLowerCase()) {
    if ("aeiou".includes(ch)) {
      vowels++;
    }
  }

  let words = text.split(" ").length;
  let reversed = text.split("").reverse().join("");

  output.innerHTML = `
    <li>Length: ${text.length} characters</li>
    <li>Words: ${words}</li>
    <li>Vowels: ${vowels}</li>
    <li>Uppercase: ${text.toUpperCase()}</li>
    <li>Lowercase: ${text.toLowerCase()}</li>
    <li>Reversed: ${reversed}</li>
  `;
});


// ---------- 9. To-do list using array + localStorage ----------
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const taskCount = document.getElementById("taskCount");

function getTasks() {
  try {
    let data = localStorage.getItem("tasks");
    return data === null ? [] : JSON.parse(data);
  } catch (error) {
    console.log("Error reading tasks:", error);
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
  let tasks = getTasks();
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    let cssClass = task.done ? "done" : "";
    taskList.innerHTML += `
      <li>
        <span class="taskText ${cssClass}" data-index="${index}">${task.text}</span>
        <button class="deleteTask deleteBtn" data-index="${index}">X</button>
      </li>
    `;
  });

  let pending = tasks.filter((t) => t.done === false).length;
  taskCount.textContent = "Pending tasks: " + pending + " / " + tasks.length;
}

document.getElementById("addTaskBtn").addEventListener("click", function () {
  let text = taskInput.value.trim();
  if (text === "") {
    return;
  }
  let tasks = getTasks();
  tasks.push({ text: text, done: false });
  saveTasks(tasks);
  taskInput.value = "";
  showTasks();
});

// Event delegation: click on text = done, click on X = delete
taskList.addEventListener("click", function (event) {
  let index = event.target.dataset.index;
  let tasks = getTasks();

  if (event.target.classList.contains("taskText")) {
    tasks[index].done = !tasks[index].done;
  } else if (event.target.classList.contains("deleteTask")) {
    tasks.splice(index, 1);
  } else {
    return;
  }
  saveTasks(tasks);
  showTasks();
});

showTasks();


// ---------- 10. Web facts using object + for...in loop ----------
const webFacts = {
  HTML: "Gives the structure of the page (index.html)",
  CSS: "Gives colours, fonts and layout (style.css)",
  JavaScript: "Makes the page interactive (script.js)"
};

const factList = document.getElementById("factList");

for (let key in webFacts) {
  factList.innerHTML += `<dt>${key}</dt><dd>${webFacts[key]}</dd>`;
}

// while loop: sum of numbers from 1 to 10
let num = 1;
let sum = 0;
while (num <= 10) {
  sum += num;
  num++;
}
document.getElementById("sumResult").textContent = "Fun fact: the sum of numbers 1 to 10 is " + sum + " (calculated using a while loop).";


// ---------- 11. Saved messages (localStorage) ----------
const messageList = document.getElementById("messageList");

function getMessages() {
  try {
    let data = localStorage.getItem("messages");
    if (data === null) {
      return [];
    }
    return JSON.parse(data);
  } catch (error) {
    console.log("Error reading messages:", error);
    return [];
  }
}

function showMessages() {
  let messages = getMessages();
  messageList.innerHTML = "";

  if (messages.length === 0) {
    messageList.innerHTML = "<li>No messages yet.</li>";
    return;
  }

  for (let i = 0; i < messages.length; i++) {
    let m = messages[i];
    messageList.innerHTML += `
      <li>
        <strong>${m.name}</strong> (${m.topic}, reply by ${m.reply}): ${m.message}
        <button class="deleteBtn" data-index="${i}">Delete</button>
      </li>
    `;
  }
}

// Event delegation: one listener on the list handles all delete buttons
messageList.addEventListener("click", function (event) {
  if (event.target.classList.contains("deleteBtn")) {
    let index = event.target.dataset.index;
    let messages = getMessages();
    messages.splice(index, 1);
    localStorage.setItem("messages", JSON.stringify(messages));
    showMessages();
  }
});

showMessages();


// ---------- 12. Form validation ----------
const form = document.getElementById("contactForm");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop page from reloading

  errorMsg.textContent = "";
  successMsg.textContent = "";

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let age = Number(document.getElementById("age").value);
  let topic = document.getElementById("topic").value;
  let reply = document.querySelector('input[name="reply"]:checked').value;
  let message = document.getElementById("message").value.trim();
  let agree = document.getElementById("agree").checked;

  // checking each field
  if (name === "" || name.length < 3) {
    errorMsg.textContent = "Please enter a name (at least 3 letters).";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    errorMsg.textContent = "Please enter a valid email.";
    return;
  }

  if (age < 1 || age > 100 || isNaN(age)) {
    errorMsg.textContent = "Please enter a valid age.";
    return;
  }

  if (topic === "") {
    errorMsg.textContent = "Please select a topic.";
    return;
  }

  if (message.length < 10) {
    errorMsg.textContent = "Message should be at least 10 characters.";
    return;
  }

  if (!agree) {
    errorMsg.textContent = "You must agree to the terms.";
    return;
  }

  // everything is fine, so save the message
  let messages = getMessages();
  messages.push({ name: name, email: email, topic: topic, reply: reply, message: message });
  localStorage.setItem("messages", JSON.stringify(messages));

  successMsg.textContent = "Thank you " + name + "! Your message is saved.";
  form.reset();
  showMessages();
});
