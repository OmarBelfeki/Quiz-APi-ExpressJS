const mongoose = require("mongoose");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/questions", require("./routes/quizRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("✅ MongoDB connected");
    } catch (error) {
        console.log("❌ MongoDB connection failed", error);
        process.exit(1);
    }
};

connectDB();

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));

