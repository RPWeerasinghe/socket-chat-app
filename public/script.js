const socket = io();

const sendButton = document.getElementById('sendButton');
const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');

sendButton.addEventListener('click',()=>{

    if (messageInput.value.trim() !== ""){
        socket.emit('message', messageInput.value);
        messageInput.value = "";
    }

    
})

socket.on('message', (data)=>{
        messagesDiv.innerHTML = "<p>" + data + "</p>";
    })