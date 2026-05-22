import mongoose from "mongoose";

const globalForMongoose = globalThis;

export async function connectMongo() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Falta MONGODB_URI en las variables de entorno.");
  }

  if (globalForMongoose.mongooseConnection) {
    return globalForMongoose.mongooseConnection;
  }

  globalForMongoose.mongooseConnection = await mongoose.connect(uri, {
    dbName: uri.split("/").pop()?.split("?")[0] || "sermotrix"
  });

  return globalForMongoose.mongooseConnection;
}
