import express from "express";
import contactus from "./contact-us.js";
import inputPage from "./input-page.js";
const app = express();  


app.use((req, res, next) => {
    console.log("i am 1st",req.url);
    // res.send("Hello from Express");
    next();

    
  }
)
app.use((req, res, next) => {
    console.log("i am 2nd",req.method);
    next();
    
  }
)
app.use((req, res, next) => {
    console.log("i am 3rd");
    // res.send("Hello from Express.......");
    next();
    
  }
)

app.get("/", (req, res, next) => {
    contactus(req,res);
    next();
})

app.get("/contact-us", (req, res, next) => {
   inputPage(req,res);
   

})
app.post("/contact-us", (req, res, next) => {
   
   res.send("Thank you for contacting us");

})



const port = 3000;  

app.listen(port, function() {
    console.log("Server started on port 3000");
      
} 
)