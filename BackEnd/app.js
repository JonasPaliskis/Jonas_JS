
const express = require("express");
const dotenv = require("dotenv");
const cors   = require("cors");

const connectDB = require("./config/db.js");
const userRouter = require("./routes/userRoutes.js");
const favRouter = require("./routes/favRoutes.js");

const postRouter = require("./routes/postRoutes.js");
const catRouter = require("./routes/catRoutes.js");

const errorHandler = require("./middleware/errorHandler.js");


dotenv.config();       //--------MUST BE ON TOP

const app = express();
const port = `${process.env.PORT}`;


connectDB();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(errorHandler);


// ROUTES:
app.use("/users", userRouter);  //  http://localhost:8000/users/register
app.use("/fav", favRouter);     //  http://localhost:8000/fav
app.use("/post", postRouter);     //  http://localhost:8000/post
app.use("/cat", catRouter);     //  http://localhost:8000/cat



app.listen(port, () => console.log(`Server is running on port ${port}`));