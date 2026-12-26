import "dotenv/config";
import { createInterface } from "node:readline";
import { CONNECTION } from "../config/db_config.js";
import { hashPassword } from "../utils/password_harsh.js";

// Database connection
const conn = CONNECTION();

// Normal input
function askQuestion(question) {
    return new Promise((resolve) => {
        const rl = createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question(question, (answer) => {
            rl.close();
            resolve(answer.trim());
        });
    });
}

// Password input without displaying the password
function askHidden(question) {
    return new Promise((resolve, reject) => {
        const stdin = process.stdin;

        if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
            reject(new Error("Please run this script directly in a terminal."));
            return;
        }

        let password = "";

        process.stdout.write(question);

        stdin.setEncoding("utf8");
        stdin.setRawMode(true);
        stdin.resume();

        function cleanup() {
            stdin.setRawMode(false);
            stdin.pause();
            stdin.removeListener("data", handleInput);
        }

        function handleInput(character) {
            if (character === "\u0003") {
                cleanup();
                process.stdout.write("\n");
                reject(new Error("Operation cancelled."));
                return;
            }

            if (character === "\r" || character === "\n") {
                cleanup();
                process.stdout.write("\n");
                resolve(password);
                return;
            }

            if (character === "\u007f" || character === "\b") {
                password = password.slice(0, -1);
                return;
            }

            if (character >= " ") {
                password += character;
            }
        }

        stdin.on("data", handleInput);
    });
}

// Create administrator
async function createAdmin() {
    try {
        console.log("\n================================");
        console.log(" PROPERTYMS - ADMIN ACCOUNT SETUP");
        console.log("================================\n");

        const first_name = await askQuestion("Enter first name: ");
        const last_name = await askQuestion("Enter last name: ");
        const email = (await askQuestion("Enter email: ")).toLowerCase();
        const phone = await askQuestion("Enter phone number: ");

        // Basic validation
        if (!first_name || !last_name || !email || !phone) {
            console.log("\nAll fields are required.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            console.log("\nPlease enter a valid email address.");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            console.log("\nPhone number must contain exactly 10 digits.");
            return;
        }

        const password = await askHidden("Enter admin password: ");
        const confirmPassword = await askHidden("Confirm admin password: ");

        if (password.length < 8) {
            console.log("\nPassword must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            console.log("\nPasswords do not match.");
            return;
        }

        // Check whether email or phone already exists
        const [existingUser] = await conn.query(
            `SELECT user_id, email, phone
             FROM User_account
             WHERE email = ? OR phone = ?
             LIMIT 1`,
            [email, phone]
        );

        if (existingUser.length > 0) {
            if (existingUser[0].email === email) {
                console.log("\nThis email address is already registered.");
            } else {
                console.log("\nThis phone number is already registered.");
            }

            return;
        }

        // Hash the password before storing it
        const hashedPassword = await hashPassword(password);

        // Insert administrator into database
        const [insertResult] = await conn.query(
            `INSERT INTO User_account
             (first_name, last_name, email, phone, user_password, user_role)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
                first_name,
                last_name,
                email,
                phone,
                hashedPassword,
                "admin"
            ]
        );

        console.log("\n================================");
        console.log(" ADMIN ACCOUNT CREATED SUCCESSFULLY");
        console.log("================================");
        console.log(`Admin ID: ${insertResult.insertId}`);
        console.log(`Name: ${first_name} ${last_name}`);
        console.log(`Email: ${email}`);
        console.log("Role: admin");
        console.log("\nYou can now log in through PropertyMS.");
    } catch (error) {
        console.error("\nAdmin account creation failed:", error.message);
    } finally {
        await conn.end();
    }
}

createAdmin();