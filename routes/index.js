// src/route/index.js
import express from "express";
import LinkRoute from "./links.js";

const router = express.Router();

router.use("/links", LinkRoute);

export default router;
