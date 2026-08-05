import { connect, disconnect } from "mongoose";

async function connectToDatabase() {
  try {
    const databaseUrl = process.env.MONGODB_URL;
    if (!databaseUrl) {
      throw new Error("MONGODB_URL environment variable is not set");
    }
    await connect(databaseUrl);
  } catch (error) {
    console.log("Database Connection Error:", error);
    throw new Error("Could not Connect To MongoDB");
  }
}

async function disconnectFromDatabase() {
  try {
    await disconnect();
  } catch (error) {
    console.log("Database Disconnection Error:", error);
    throw new Error("Could not Disconnect From MongoDB");
  }
}

export { connectToDatabase, disconnectFromDatabase };
