import mongoose from "mongoose";
import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
  // Listado
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts });
    } catch (e) {
      res.status(500).send(e.message);
    }
  }

  // Form crear (con lista de usuarios para el <select>)
  async newForm(req, res) {
    try {
      const users = await userRepository.findAll();
      res.render("posts-new", { userId: "", users });
    } catch (e) {
      res.status(500).send(e.message);
    }
  }

  // Form editar
  async editForm(req, res) {
    try {
      const post = await postService.getPost(req.params.id);
      if (!post) return res.status(404).send("Post no encontrado");
      res.render("posts-edit", { post });
    } catch (e) {
      res.status(500).send(e.message);
    }
  }

  // Crear
  async create(req, res) {
    try {
      const { userId, title, content, imageUrl, hashtags } = req.body;

      // Validación defensiva: asegurar ObjectId válido
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).send("userId inválido: debe ser un ObjectId de 24 hex.");
      }

      const data = {
        title,
        content,
        imageUrl,
        hashtags: (hashtags || "").split(",").map(h => h.trim()).filter(Boolean)
      };

      await postService.createPost(userId, data);
      res.redirect("/posts");
    } catch (e) {
      res.status(400).send(e.message);
    }
  }

  // Actualizar
  async update(req, res) {
    try {
      const { title, content, imageUrl, hashtags } = req.body;
      const data = {
        title,
        content,
        imageUrl,
        hashtags: (hashtags || "").split(",").map(h => h.trim()).filter(Boolean)
      };
      await postService.updatePost(req.params.id, data);
      res.redirect("/posts");
    } catch (e) {
      res.status(400).send(e.message);
    }
  }

  // Eliminar
  async remove(req, res) {
    try {
      await postService.deletePost(req.params.id);
      res.redirect("/posts");
    } catch (e) {
      res.status(400).send(e.message);
    }
  }
}

export default new PostController();
