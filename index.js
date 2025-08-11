import express from "express";
import db from "./config/db.js";
import appRoutes from "./routes/routes.js";

const PORT = 6060;
const app = express();
app.use(express.json());
app.use("/", appRoutes);

app.listen(PORT, async () => {
  try {
    await db.sync();
    console.log("База данных успешна подключена");
  } catch (error) {
    console.log("Произошла ошибка при подключении базы данных: " + error.message);
  }
  console.log(`Сервер запущем на http://localhost:${PORT}`);
});
