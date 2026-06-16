import app from "./src/app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, () => {
  console.log(`
  =================================================
  🚀 Velocity Sandbox API is running on port ${PORT}
  =================================================
`);
});
