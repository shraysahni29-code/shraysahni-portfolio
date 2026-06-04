import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getMongoClientPromise(): Promise<MongoClient> {
  const uriCandidate = process.env.MONGODB_URI ?? process.env.MONGO_URI;
  const uri = uriCandidate?.trim();

  if (!uri) {
    throw new Error("MongoDB URI missing. Set MONGODB_URI (or MONGO_URI) in .env.local.");
  }
  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    throw new Error("MongoDB URI must start with mongodb:// or mongodb+srv://.");
  }
  if (uri.includes("<username>") || uri.includes("<password>")) {
    throw new Error("Replace <username> and <password> in your MongoDB URI with real values.");
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo._mongoClientPromise = client.connect();
  }

  return globalForMongo._mongoClientPromise;
}
