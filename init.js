const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
.then((res) => {
    console.log("connection success");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

let allChats = [
  {
    from: "Mayukh",
    to: "Rocky",
    msg: "Hello buddy",
    created_at: new Date(),
  },
  {
    from: "Rocky",
    to: "Mayukh",
    msg: "Hey! How are you?",
    created_at: new Date(),
  },
  {
    from: "Ananya",
    to: "Souvik",
    msg: "Did you complete the assignment?",
    created_at: new Date(),
  },
  {
    from: "Souvik",
    to: "Ananya",
    msg: "Not yet, I’ll finish it tonight.",
    created_at: new Date(),
  },
  {
    from: "Priya",
    to: "Amit",
    msg: "Let’s meet for coffee tomorrow ☕",
    created_at: new Date(),
  },
  {
    from: "Amit",
    to: "Priya",
    msg: "Sure, 5 PM works for me.",
    created_at: new Date(),
  },
  {
    from: "Rahul",
    to: "Sneha",
    msg: "Happy Birthday 🎉 Have a great day!",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
