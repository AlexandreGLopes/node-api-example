import "express-async-errors";
import express from "express";
import taxRoutes from "./routes/tax.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { swaggerDocs } from "./config/swagger";
import { env } from "./config/env";

const app = express();
app.use(express.json());

const apiVersion = "v1"

app.use(`/${apiVersion}/taxes`, taxRoutes);

const PORT = env.PORT;
swaggerDocs(app, PORT);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Docs available on http://localhost:${PORT}/api-docs`);
});