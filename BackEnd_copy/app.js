const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRouter = require("./routes/studentRoutes");
const subjectRouter = require("./routes/subjectRoutes"); // If you added this
const errorHandler = require("./middleware/errorHandler");

dotenv.config();
const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/students", studentRouter);
// app.use("/subjects", subjectRouter); // Uncomment if you created the subject routes file

// Error Handling
app.use(errorHandler);

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Server is running on port ${port}`));