// const nameLine = document.querySelector("#profile-name");
// const usernameLine = document.querySelector("#profile-username");

// async function showProfile() {
//     nameLine.textContent = "Loading profile...";
//     usernameLine.textContent = "";
//     const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//     const profile = await response.json();
//     nameLine.textContent = "Name: " + profile.name;
//     usernameLine.textContent = "Username: " + profile.username;
// }


showProfile();
const loadButton = document.querySelector("#load-profile");
loadButton.addEventListener("click", showProfile);


// try {
//     const profile = JSON.parse('{"name":}');
//     console.log(profile.name);
// } catch {
//     console.log("Could not read the profile");
// }


// try {
//     const profile = JSON.parse("{}");

//     if (!profile.name) {
//         throw new Error("The profile has no name");
//     } console.log(profile.name);
// }  catch (error) {
//         console.log(error.message);
// }

const nameLine = document.querySelector("#profile-name");
const usernameLine = document.querySelector("#profile-username");

async function showProfile() {
    nameLine.textContent = "Loading profile...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const profile = await response.json();
        nameLine.textContent = "Name: " + profile.name;
        usernameLine.textContent = "Username: " + profile.username;
    } catch (error) {
        nameLine.textContent = "Unable to load the profile. Please try again.";
        usernameLine.textContent = "Can't fetch the username. Please reload..."
        console.log(error.message);
    }
}

loadButton.addEventListener("click", showProfile);

