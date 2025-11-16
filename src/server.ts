import "dotenv/config";
import app from "./app.js";
import { logger } from "./utils/logger.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
//   logger.log({"level": "info", "message": `Server is running on port ${PORT}` });
});