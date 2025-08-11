import Category from "../models/Category.js";
import Product from "../models/Product.js";

class ProductController {
  async create(req, res) {
    try {
      const { title, price, categoryId } = req.body;
      const newProduct = await Product.create({
        title,
        price,
        category_id: +categoryId,
      });

      res.status(201).json({ message: "Новый продукт был успешно создан", product: newProduct });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const products = await Product.findAll({
        attributes: ["id", "title", "price"],
        order: [["price", "DESC"]],
        include: [{ model: Category, attributes: ["category_name"] }],
      });

      const formattedProducts = products.map(product => ({
        id: product.id,
        title: product.title,
        price: product.price,
        category: product.Category.category_name,
      }));

      res.json(formattedProducts);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new ProductController();
