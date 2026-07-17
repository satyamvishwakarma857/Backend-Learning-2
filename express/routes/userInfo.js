import express from "express";
import path from "path";

const userInfoRouter = express.Router();


import { userInfo } from "../controllers/homes.js";


userInfoRouter.post("/user-info",userInfo); 

export default userInfoRouter;