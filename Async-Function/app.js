
// console.log("1. Start");

// setTimeout( () => {
//     console.log("2. Timeout");
// }, 1000);

// console.log("3. Keep going");

// function getPracticeProfile(shouldWork) {
//     return new Promise( (resolve, reject) => {
//         setTimeout(() => {
//             if (shouldWork) {
//                 resolve( { name: "Ada", username: "first"});
//             } else {
//                 reject(new Error("Profile unavailable"));
//             }
//         }, 1000);
//     });
// }

// async function showPracticeProfile() {
//     try {
//         const profile = await getPracticeProfile(false);
//         console.log(profile.name, profile.username); 
//     } catch (error) {
//         console.log(error.message);
//     }
// }

// showPracticeProfile();


// getPracticeProfile(false)
//   .then( (profile) => console.log(profile.name, profile.username))
//   .catch( (error) => console.log(error.message));


// async function getJSON(url) {
//     const response = await fetch(url);

//     if (!response.ok) {
//         throw new Error("HTTP" + response.status);
//     }

//     return response.json();
// }

// async function showProfile() {
//     try {
//         const profile = await getJSON("https://jsonplaceholder.typicode.com/users/761");
//         console.log(profile.name, profile.username);
//     } catch (error) {
//         console.log("Could not load the profile.", error.message);
//     }
// }


// showProfile();


function loadItem(label, milliiseconds) {

    console.log("Starting" + label);

    return new Promise( (resolve) => {
        setTimeout(() => {
            console.log("Finished" + label);
            resolve(label);
        }, milliiseconds);
    });

}

// async function run() {
//     await loadItem("profile", 600);
//     await loadItem("to-dos", 1000);
//     console.log("Page ready");
// }

async function run() {
    await Promise.all([
        loadItem("profile", 600),
        loadItem("to-dos", 1000),
    ]);
    console.log("Page ready");
}

run();