import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
  async createPost(userId, postData) {
    const user = await userRepository.findById(userId);
    if (!user) throw new Error("Usuario no encontrado");
    // Acepta title, content, hashtags[], imageUrl
    return await postRepository.create({ ...postData, user: user._id });
  }

  async getPosts() {
    return await postRepository.findAll();
  }

  async getPostsByUser(userId) {
    return await postRepository.findByUser(userId);
  }

  async getPost(postId) {
    return await postRepository.findById(postId);
  }

  async updatePost(postId, data) {
    return await postRepository.update(postId, data);
  }

  async deletePost(postId) {
    return await postRepository.delete(postId);
  }
}

export default new PostService();
