import express,  {type Express}  from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import authRouter from "@/interface-adapters/routes/AuthRoutes";
import userRouter from "@/interface-adapters/routes/UserRoutes";

const app:Express = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true, 
}));
app.use(cookieParser());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

export default app;