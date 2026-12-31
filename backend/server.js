import app from "./src/app.js";
import { env, checkEnv } from "./src/config/env.js";
import { connectDB } from "./src/config/db.js";

checkEnv();

// Start listening immediately (fast cold starts on Render), connect DB in parallel.
app.listen(env.port, () => {
  console.log(`🚀 Server running on port ${env.port} — email provider: ${env.emailProvider}`);
});

connectDB();
