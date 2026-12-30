import "dotenv/config" // this configure the env file automatically
import dbConn from "./config/db.js"//this is database connection
import app from "./app.js"

try {


    // connecting db
    const mongoURI = process.env.MONGO_URI
    await dbConn(mongoURI)

    // listening on port
    const listenOn = process.env.PORT || 6000
    app.listen(listenOn, () => {
        console.log("server started successfully")
    })

} catch (error) {
    console.log("server issue try again later",error);
    process.exit(1)
}
