
const mongoose = require("mongoose");
require("dotenv").config();

const Admin = require("./models/Admin");

const resetAdminPassword = async () => {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected!");

        const email = "admin@test.com";
        const newPassword = "YOUR_NEW_PASSWORD";

        const admin = await Admin.findOne({
            email: email.toLowerCase().trim()
        });

        if (!admin) {
            console.log("Admin not found!");
            return;
        }

        // Assign plain password.
        // Admin model automatically hashes it.
        admin.password = newPassword;

        await admin.save();

        console.log("Admin password reset successfully!");
        console.log("Admin Email:", admin.email);

    } catch (error) {
        console.error("Error:", error.message);

    } finally {
        await mongoose.disconnect();
        console.log("MongoDB disconnected.");
    }
};

resetAdminPassword();