const nameLine = document.querySelector("#profile-name");
const usernameLine = document.querySelector("#profile-username");

async function showProfile() {
    nameLine.textContent = "Loading profile...";
    usernameLine.textContent = "";
    const response = await fetch("https://jsonplaceholder.typicode.com/users/4");
    const profile = await response.json();
    nameLine.textContent = "Name: " + profile.name;
    usernameLine.textContent = "Username: " + profile.username;
}


showProfile();
const loadButton = document.querySelector("#load-profile");
loadButton.addEventListener("click", showProfile);