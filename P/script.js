// Register Admin
function registerAdmin(){

    if(localStorage.getItem("admin")){
        alert("Admin already exists");
        return;
    }

    let admin={
        name:document.getElementById("name").value,
        email:document.getElementById("email").value,
        password:document.getElementById("password").value
    };

    localStorage.setItem("admin",JSON.stringify(admin));
    alert("Registered successfully");
    location="login.html";
}

// Login
function loginAdmin(){

    let email=document.getElementById("loginEmail").value;
    let password=document.getElementById("loginPassword").value;

    let admin=JSON.parse(localStorage.getItem("admin"));

    if(
        admin &&
        email===admin.email &&
        password===admin.password
    ){
        localStorage.setItem("loggedIn","true");
        alert("Login successful");
        location="dashboard.html";
    }else{
        alert("Invalid login");
    }
}

// Add Collaborator
function addCollaborator(){

    let email=document.getElementById("collabEmail").value;

    let collaborators=
    JSON.parse(localStorage.getItem("collaborators")) || [];

    collaborators.push(email);

    localStorage.setItem(
        "collaborators",
        JSON.stringify(collaborators)
    );

    showCollaborators();
}

// Show Collaborators
function showCollaborators(){

    let list=document.getElementById("collabList");

    if(!list) return;

    list.innerHTML="";

    let collaborators=
    JSON.parse(localStorage.getItem("collaborators")) || [];

    collaborators.forEach(function(email){
        list.innerHTML += `<li>${email}</li>`;
    });
}

showCollaborators();

// Chat
function sendMessage(){

    let msg=document.getElementById("message").value;

    let chats=
    JSON.parse(localStorage.getItem("chats")) || [];

    chats.push("Admin: " + msg);

    localStorage.setItem(
        "chats",
        JSON.stringify(chats)
    );

    displayChat();
}

function displayChat(){

    let box=document.getElementById("chatBox");

    if(!box) return;

    box.innerHTML="";

    let chats=
    JSON.parse(localStorage.getItem("chats")) || [];

    chats.forEach(function(chat){
        box.innerHTML += `<p>${chat}</p>`;
    });
}

displayChat();

// Navigation
function goChat(){
    location="chat.html";
}

function logout(){
    localStorage.removeItem("loggedIn");
    location="login.html";
}