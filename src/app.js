const express = require ("express");
const app = express();
const bookroutes = require("./routes/bookRoutes");
app.get("/", (req,res) => {
    res.send("welcome to the library managment system !");
});
const books= [{
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin"

},
{
        id: 2,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt"
    }

];
app.get("/books",(req,res)=>{
    res.json(books);
});
app.use("/books", bookroutes);
module.exports = app;
