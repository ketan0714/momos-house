
import express from "express";
import { getAllOutlets } from "../controllers/outletController.js";

const router = express.Router();

router.get("/", getAllOutlets);

export default router;
