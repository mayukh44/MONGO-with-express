const express = require("express");
const mongoose = require("mongoose");
const app = express();
let port = 8080;
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

// ----------- Middleware setup -----------
app.set("views", path.join(__dirname, "views")); // Set folder for ejs templates
app.use(express.static(path.join(__dirname, "public"))); // Serve static files (css, js, images)
app.set("view engine", "ejs"); // Set ejs as view engine
app.use(express.urlencoded({extended: true})); // Parse form data
app.use(methodOverride("_method")); // Allow PUT & DELETE requests using ?_method=

// ----------- MongoDB Connection -----------
main()
.then(() => {
    console.log("connection success");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// ----------- Routes -----------

// Show all chats
app.get("/chats", async (req, res) => {
    let data = await Chat.find(); // Fetch all chats from DB
    res.render("index.ejs", {data}); // Pass chats to index.ejs
})

// Create new chat (form submit)
app.post("/chats", (req, res)=>{
    let {from, to, msg} = req.body;

    // Create new chat document
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });

    // Save chat to DB
    newChat.save()
    .then(()=>{
        console.log("The new data was saved");
    })
    .catch((err)=>{
        console.log(err);
    });

    res.redirect("/chats"); // Redirect to chats list
});

// Show edit form for a specific chat
app.get("/chats/:id/edit", async (req, res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id); // Find chat by id
    res.render("edit.ejs", {chat}); // Render edit form with chat data
})

// Update chat message
app.put("/chats/:id", async (req, res) => {
    let {id} = req.params;
    let {newMsg} = req.body;

    // Update chat with new message
    let newChat = await Chat.findByIdAndUpdate(
        id, 
        { msg: newMsg }, 
        { runValidators: true, new: true }
    );

    res.redirect("/chats"); // Go back to chats list after update
});

// delete by id 
app.delete("/chats/:id", async (req, res) => {
    let {id} = req.params;

    await Chat.findByIdAndDelete(id);

    res.redirect("/chats");
});


// Show new chat form
app.get("/chats/new", (req, res) => {
    res.render("forms.ejs"); // Render form to add new chat
})

// Root route (just for testing)
app.get("/", (req, res)=>{
    res.send("Root is working");
})

// Start server
app.listen(port, ()=>{
    console.log("App is listening...");
})
