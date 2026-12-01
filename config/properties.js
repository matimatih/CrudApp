export const PORT = Number(process.env.PORT || 4000);
export const DB_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/crud-mean';
export const secret = process.env.JWT_SECRET || "node-secret-key";
