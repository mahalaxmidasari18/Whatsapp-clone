const socket = io("http://localhost:8000");

const form = document.getElementById("send-container");
const messageInput = document.getElementById("messageInp");
const messageContainer = document.querySelector(".container");
var audio=new Audio('ting.mp3');
let audioUnlocked = false;
document.addEventListener(
  "click",
  () => {
    audioUnlocked = true;
  },
  { once: true },
);
form.addEventListener(
  "submit",
  () => {
    audioUnlocked = true;
  },
  { once: true },
);
const append = (message, position) => {
  if (!messageContainer) return;

  const messageElement = document.createElement("div");
  messageElement.innerText = message;
  messageElement.classList.add("message", position);
  messageContainer.append(messageElement);

  // Only play sound for incoming messages
  if (position === "left" && audioUnlocked) {
    audio.play().catch((err) => console.log("Audio blocked:", err));
  }

  // Auto-scroll
  messageContainer.scrollTop = messageContainer.scrollHeight;
};




form.addEventListener(`submit`,(e)=>{
e.preventDefault();
const message=messageInput.value;
append(`You:${message}`,'right');
socket.emit('send',message);
messageInput.value=''
})
const username = prompt("Enter your name to join");

if (username) {
  socket.emit("new-user-joined", username);
}

socket.on("user-joined", (username) => {
  append(`${username} joined the chat`, "left");
});
socket.on("receive", ({ name, message }) => {
  append(`${name}: ${message}`, "left");
});

socket.on("user-left", (name) => {
  append(`${name} left the chat`, "right");
});
