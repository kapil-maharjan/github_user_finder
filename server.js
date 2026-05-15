// use express framework for back end to connect front website

const express = require("express");
const fs = require("fs"); //file system for read, check, etc;
const path = require("path"); //connect to the related file
const app = express(); // create API route
const PORT = 3000; //define port number to open app;

app.use(express.json()); //parse data into JSON
app.use(express.static(__dirname)); // allows to access all related files

const FILE_PATH = path.join(__dirname, "history.json"); //pointing to path and save history


// read existing file inside api(request, response)
app.post("/api/save-history", (req, res) => {
    const newData = req.body;

    let history = [];
    if(fs.existsSync(FILE_PATH)) {
// use try/catch to prevent run code that might crash or corrupted JSON file
        try {
            //read raw text string using "utf8" text encoding
            const rawData = fs. readFileSync(FILE_PATH, "utf8" );
            history = JSON.parse(rawData); //convert to JS array;
        } catch(error) {
            history = [];
        }
    }

    // delete same username and save new username to the top
    history = history.filter(item => item.username.toLowerCase() !== newData.username.toLowerCase());
    history.unshift(newData);

    // save 5 history only
    if(history.length > 5){
        history = history.slice(0, 5);
    }

    // auto save to history file on my computer
    fs.writeFile(FILE_PATH, JSON.stringify(history, null, 2), (err) => {
        if(err) {
            console.error("Failed to write file", err);
            return res.status(500).json({ error: "Cannot write to file"});
        }
        res.json({message: "Saved Successfully"});
    })
});


// activate and listen on the port 3000
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});