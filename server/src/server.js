
import "dotenv/config";

import mongoose from "mongoose";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server
    await connectDB();

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    // Gracefully handle application shutdown
    const shutdown = (signal) => {
      console.log(`${signal} received. Shutting down server...`);

      server.close(async () => {
        // console.log("HTTP server closed. Closing MongoDB...");
        try {
          // Close MongoDB connection
          await mongoose.connection.close();

          console.log("MongoDB connection closed");
          process.exit(0);
        } catch (error) {
          console.error("Error during shutdown:", error.message);
          process.exit(1);
        }
      });
    };

    // Handle terminal interruption and termination signals
    process.on("SIGINT", () => shutdown("SIGINT"));          //Interrupt Signal
    process.on("SIGTERM", () => shutdown("SIGTERM"));        // Terminate  Signal

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
