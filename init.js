const mongoose = require("mongoose");
const Chat = require("./models/chats.js");

main().then((res) => {
    console.log("connection successful");
}).catch((err) => {
    console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

let allChats = [
    {
       from: "Kashish",
       to: "Dev", 
       msg: "Give me my money back",
       created_at: new Date(),
    },
    {
        from: "Rahul",
        to: "Prachi",
        msg: "Hello Prachi",
        created_at: new Date()
    },
    {
        from: "Vidyut",
        to: "Lakshay",
        msg: "How are you bro",
        created_at: new Date()
    },
    {
        from: "Mummy",
        to: "Kashish",
        msg: "Come back to home",
        created_at: new Date()
    },
    {
        from: "Boss",
        to: "Employee",
        msg: "Send me those files immediately",
        created_at: new Date()
    },
    {
        from: "Annu",
        to: "Ansh",
        msg: "Where are you",
        created_at: new Date(),
    }
];

Chat.insertMany(allChats);

