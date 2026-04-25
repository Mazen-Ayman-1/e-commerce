
let users = JSON.parse(localStorage.getItem('users')) || [];
users = users.filter(user => user.username.trim() !== "" && user.password.trim() !== "");

const admins = [
    { username: "Admin1", password: "Admin1" }
];

function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}


function register(username,password)
{

    if (!username || !password) {
    alert("Please fill all fields.");
    return false;
    }

    if (users.some(user => user.username === username)) {
    alert("Username already exists.");
    return false;
    }

    users.push({ username, password });
    saveUsers();
    alert("Registration successful!");
    return true;
}


function login(username, password) {

    let admin = admins.find(a => a.username === username && a.password === password);
    if (admin) {
    alert("Admin login successful! Welcome " + username);
    window.location.href = "admindashboard.html";
    return true;
    }

    let user = users.find(user => user.username === username && user.password === password);
    if (user) {
        alert("Login successful! Welcome " + username);
        window.location.href = "home.html";
        return true;
        
    } else {
        alert("Invalid credentials.");
        return false;
    }
}