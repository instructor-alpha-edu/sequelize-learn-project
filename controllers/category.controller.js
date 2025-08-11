import Category from "../models/Category.js";

class CategoryController {
  async getAll(req, res) {
    try {
      const categories = await Category.findAll();

      if (!categories.length) {
        return res.status(404).json({ error: "Список категорий пуст" });
      }

      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const { categoryName } = req.body;
      const newCategory = await Category.create({ category_name: categoryName });

      res
        .status(201)
        .json({ message: "Новая категория была успешна добавлена", category: newCategory });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new CategoryController();
