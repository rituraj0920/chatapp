const socket = io('http://localhost:8000');

const form=document.getElementById("send-container");
const messageInput =document.getElementById("messageInp");
const messageContainer =document.querySelector(".container");


function append(message,position){
    const messageElement = document.createElement("div");
    messageElement.innerText = message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.append(messageElement);
    console.log(message);
}

const name=prompt("Say Your Name");

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const message=messageInput.value;
    append(`you : ${message} `,'right');
    socket.emit('send',message);
    messageInput.value="";
    
})

socket.emit('new-user-joined',(name));

socket.on('user-joined',name=>{
    console.log(name);
   append(`${name } joined the chat`,"newjoin");
})

socket.on('receive',data=>{
   append(`${data.name}: ${data.message}`,"left");
})
socket.on('left',name=>{
   append(`${name} left the chat`,"left");
})