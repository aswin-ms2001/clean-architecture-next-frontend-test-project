import app from "./app";
import { connectDatabase } from "@/infrastructure/database/mongodb/connectDatabase";

async function bootstrap() {
    await connectDatabase();

    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
}

bootstrap();