import express from "express";


const homeRouter = express.Router();
import { homes } from "../controllers/homes.js";
import { getUserInfo } from "../controllers/homes.js";


homeRouter.get("/", homes);
homeRouter.get("/user-info", getUserInfo);

export default homeRouter;