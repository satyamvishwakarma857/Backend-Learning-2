import express from "express";

import homeRouter from "./routes/homeRouter.js";
import hostRouter from "./routes/hostRouter.js";
import userInfoRouter from "./routes/userInfo.js";
const app = express();  

app.set("view engine", "ejs");  
app.set("views", "views");  

app.use(express.urlencoded({ extended: true }));

app.use( homeRouter);

app.use("/host", hostRouter);


app.use(userInfoRouter);









const port = 3000;  

app.listen(port, function() {
    console.log("Server started on port 3000");
      
} 
)