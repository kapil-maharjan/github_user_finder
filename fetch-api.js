const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#emailError");
const emailRegEx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const searchBtn = document.querySelector("#search-btn");


//addEventlistener to set valid-border class to username input
usernameInput.addEventListener("input", () => {
    if(usernameInput.value.length > 0){
        usernameInput.classList.add("valid-border");
    }
});


// addEventListener to check valid email input
emailInput.addEventListener("input", () => {

    if(emailRegEx.test(emailInput.value)){
        emailError.textContent = "";
        emailError.classList.remove("error-border");
        emailError.classList.add("valid-border");
        emailInput.classList.add("valid-border");
    } else {
        // high in red color/border if invalid with popup message
        emailError.textContent = "Invalid Email Format";
        emailError.classList.add("error-border");
        emailInput.classList.add("error-border");
        emailError.classList.remove("valid-border");
        emailInput.classList.remove("valid-border");
    }
});

// listen click event for button

searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();

    if(!username) {
        alert("Please enter Github username");
        return;
    } 
    
    //verify email with regex before search
    if(!emailRegEx.test(email)){
        alert("Please enter a valid email address");
        return;
    }
    //if above conditions met, then fetch API
    fetchGitHubData(username);
});

// fetch public api by async function

async function fetchGitHubData(username) {
    // use try/catch in case something went wrong
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);

        if(!response.ok){
            alert("GitHub Profile is not found.");
            return;
        }

        const data = await response.json();

        // get profile pic, name, followers, repos & bio.
        const getData = {
            username: data.login,
            name: data.name || data.login,
            pic: data.avatar_url,
            followers: data.followers,
            repos: data.public_repos,
            bio: data.bio || "No bio data"
        };

        displayData(getData); //show data
        saveToComputerFile(getData); // save into history.json file

    } catch (error) {
        console.error("Something went wrong", error);
    }
}

// function for display profile and data
function displayData(data) {
    
    document.querySelector("#profile-card").style.display = "block";
    document.querySelector("#avatar").removeAttribute("hidden");
    document.querySelector("#avatar").src = data.pic;
    document.querySelector("#name").textContent = data.name;
    document.querySelector("#bio").textContent = data.bio;
    document.querySelector("#followers").textContent = `👥 followers: ${data.followers}`;
    document.querySelector("#repos").textContent = `📦 Public repos: ${data.repos}`;
}

// async function for send data and save into history file

async function saveToComputerFile(newData) {
    try {
        await fetch("/api/save-history", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(newData)
        });
    } catch {
        // in case arror
        alert("Error saving to server file.");
    }
}



