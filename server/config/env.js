import dotenv from "dotenv";
dotenv.config();

if (!process.env.PORT) {
  throw new Error("Port is not define");
}

if (!process.env.DATABASE_URL) {
  throw new Error("Database url is not define");
}

if (!process.env.ACCESS_TOKEN_SECRET) {
  throw new Error("Access token is not define");
}

if (!process.env.REFRESH_TOKEN_SECRET) {
  throw new Error("Refresh token is not define");
}

if (!process.env.CLIENT_URL) {
  throw new Error("Client url is not define");
}

export const config = {
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  CLIENT_URL: process.env.CLIENT_URL,
};
