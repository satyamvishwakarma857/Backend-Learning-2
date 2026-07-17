import path from "path";

export const homes = (req, res) => {
    // res.sendFile(path.join(__dirname, "../", "views", "home.html"));
    res.sendFile(path.join(process.cwd(), "views", "home.html"));
    // res.send("Welcome to the Home Page");
}

export const about = (req, res) => {
    // res.send("Welcome to the Host Page..");
    res.sendFile(path.join(process.cwd(), "views", "host.html"));
}



import Home from "../routes/models/home.js";
export const userInfo = async(req, res) => {
    // res.sendFile(path.join(process.cwd(), "views", "user-info.html"));
   
    // res.send("Welcome to the User Info Page");
    // console.log("User Info:", req.body);
    const home = new Home(req.body.name, req.body.price, req.body.location, req.body.rating);
    await home.save();
    // userInfo.push(req.body);
    res.redirect("/user-info");

  
}
export const getUserInfo = async (req, res) => {

    const userInfo = await Home.getAllHomes();

    res.render("user-info", { userInfo });

};
