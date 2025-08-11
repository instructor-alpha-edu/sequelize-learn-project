import { Sequelize } from "sequelize";
import "dotenv/config";

const { DB_URL } = process.env;

const db = new Sequelize(DB_URL, {
  dialect: "postgres",
  logging: false,
});

export default db;
