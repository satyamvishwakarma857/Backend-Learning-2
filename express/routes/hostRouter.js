import express from "express";  


const hostRouter = express.Router();
import { about } from "../controllers/homes.js";

hostRouter.get("/contact",about);

export default hostRouter;  