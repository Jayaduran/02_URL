import { Router } from "express";
import controllers from "../controllers/controllers.js";
const router = Router();

router.post("/", controllers.createUrl);
router.get("/get", controllers.getAllUrls);
router.get("/redirect/:id", controllers.redirectUrl);
router.get("/:id", controllers.getUrlById);
router.delete("/:id", controllers.deleteUrlById);

export default router;