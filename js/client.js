const socket=io('http://localhost:8000');

//Get DOM elements in respected JS variable
const form=document.getElementById('send-container');
const messageInput=document.getElementById('messageInp');
const messageContainer=document.querySelector(".container");

//Audio that will play on receiving messages
var audio=new Audio('happy-message-ping-351298.mp3');

//Function which will appens event info to the conatiner
const append=(message,position)=>{
    const messageElement=document.createElement('div');
    messageElement.innerText=message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.appendChild(messageElement);
    if(position=='left'){
    audio.play();
    }
}

//ask new user for his/her name and let the server know!
const username=prompt("Enter your name to join:");
socket.emit('user-joined', username);

//if a new user joins, receive event from the server
socket.on('user-joined', (newUsername) => {
    //if new user joins,let other users connected to the server know!
    append(`${newUsername} joined the chat`, 'left');
});

//if server sends a message, receive it!
socket.on('receive', (data) => {
    //if someone sends a message, broadcast it to other users!
    append(`${data.name}: ${data.message}`, 'left');
    audio.play();
});

//if someone leaves the chat, append the info to the container!
socket.on('user-left', (name) => {
    //if someone leaves the chat, let other users connected to the server know!
    append(`${name} left the chat`, 'left');
    audio.play();
});

//if the form gets submitted, send server the message!
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value;
    socket.emit('send', message);
    append(`You: ${message}`, 'right');
    messageInput.value = '';
});