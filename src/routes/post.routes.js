import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// Vistas
router.get("/", postController.getAll);
router.get("/new", postController.newForm);
router.get("/:id/edit", postController.editForm);

// Acciones
router.post("/", postController.create);
router.post("/:id", postController.update);      // método simple usando POST
router.post("/:id/delete", postController.remove);

export default router;
