import dns from "node:dns";
import "dotenv/config" // this configure the env file automatically
import dbConn from "./config/db.js"//this is database connection
import app from "./app.js"

try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    const listenOn = process.env.PORT || 6000

    // connecting db
    const mongoURI = process.env.MONGO_URI
    await dbConn(mongoURI)

    // listening on port
    app.listen(listenOn, () => {
        console.log("server started successfully")
    })

} catch (error) {
    console.log("server issue try again later",error);
    process.exit(1)
}
