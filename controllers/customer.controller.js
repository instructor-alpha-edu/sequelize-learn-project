import Customer from "../models/Customer.js";

class CustomerController {
  async getAll(req, res) {
    try {
      const customers = await Customer.findAll();

      if (!customers.length) {
        return res.status(404).json({ error: "Список клиентов пуст" });
      }

      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const { firstName, lastName } = req.body;

      const newCustomer = await Customer.create({
        first_name: firstName,
        last_name: lastName,
      });

      res
        .status(201)
        .json({ message: "Новый пользователь был успешно создан", customer: newCustomer });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const customer = await Customer.findByPk(+id);

      if (!customer) {
        return res.status(404).json({ error: `Пользователь с ID - ${id} не был найден` });
      }

      res.json(customer);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { firstName, lastName } = req.body;

      await Customer.update({ first_name: firstName, last_name: lastName }, { where: { id: +id } });

      res.json({ message: `Данные пользователя с ID - ${id} были успешно обновлены` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      await Customer.destroy({ where: { id: +id } });

      res.json({ message: `Пользователь с ID - ${id} был успешно удален` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new CustomerController();
