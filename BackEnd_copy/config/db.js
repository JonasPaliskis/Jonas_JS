// Prisijungimas prie DB Duomenu Bases
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connecting = await mongoose.connect(`${process.env.MONGO_DB}`);
        console.log(`connection succesfull, ${connecting.connection.host}`);
    } catch (err) {
        console.log(`Can't connect to DB: ${err}`);
    }
}

module.exports = connectDB;