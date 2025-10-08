import "express-async-errors";
import express from "express";
import taxRoutes from "./routes/tax.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { swaggerDocs } from "./config/swagger";
import { env } from "./config/env";

const app = express();
app.use(express.json());

app.use("/tax", taxRoutes);

const PORT = env.PORT;
const SERVER_HOST = env.SERVER_HOST;
swaggerDocs(app, SERVER_HOST, PORT);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://${SERVER_HOST}:${PORT}`);
  console.log(`📚 API Docs available on http://${SERVER_HOST}:${PORT}/api-docs`);
});