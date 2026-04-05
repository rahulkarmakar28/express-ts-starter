import { config } from "dotenv";

config();

type ServerConfig = {
    PORT: Number;
};

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT),
};
