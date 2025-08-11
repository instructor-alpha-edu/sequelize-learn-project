import Category from "../models/Category.js";
import Customer from "../models/Customer.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

class OrderController {
  async create(req, res) {
    try {
      const { quantity, customerId, productId } = req.body;

      const newOrder = await Order.create({
        quantity: quantity,
        customer_id: +customerId,
        product_id: +productId,
      });

      res.status(201).json({ message: "Новый заказ был успешно создан", order: newOrder });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const orders = await Order.findAll({
        attributes: ["id", "quantity"],
        include: [
          {
            model: Customer,
            attributes: ["first_name", "last_name"],
          },
          {
            model: Product,
            attributes: ["title", "price"],
            include: [{ model: Category }],
          },
        ],
      });

      const formattedOrders = orders.map(order => ({
        id: order.id,
        customer_name: order.Customer.first_name + " " + order.Customer.last_name,
        product_name: order.Product.title,
        product_price: order.Product.price,
        quantity: order.quantity,
        total_price: +order.quantity * order.Product.price,
      }));

      res.json(formattedOrders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new OrderController();
