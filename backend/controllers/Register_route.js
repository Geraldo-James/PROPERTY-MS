
import { CONNECTION } from "../config/db_config.js";
import { hashPassword } from "../utils/password_harsh.js";
import { createToken } from "../utils/token.js";

const conn = CONNECTION();

// ======================================
// REGISTRATION ACCOUNT
// ======================================

export async function Registration(req, res) {


    console.log("Received body:", req.body);

    console.log("Input types:", {
        first_name: typeof req.body.first_name,
        last_name: typeof req.body.last_name,
        email: typeof req.body.email,
        phone: typeof req.body.phone,
        user_password: typeof req.body.user_password,
        user_role: typeof req.body.user_role
    });

    try {

        const {
            first_name,
            last_name,
            email,
            phone,
            user_password,
            user_role
        } = req.body;

        

        // 1. Validate input types
        if (
            typeof first_name !== "string" ||
            typeof last_name !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            typeof user_password !== "string" ||
            typeof user_role !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input type"
            });
        }

        // 2. Clean input
        const fname = first_name.trim();
        const lname = last_name.trim();
        const user_email = email.trim().toLowerCase();
        const tele_phone = phone.trim();
        const password = user_password;
        const role = user_role.trim().toLowerCase();

        // 3. Check empty fields
        if (
            !fname ||
            !lname ||
            !user_email ||
            !tele_phone ||
            !password ||
            !role
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 4. Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(user_email)) {
            return res.status(400).json({
                message: "Please provide a valid email address"
            });
        }

        // 5. Validate phone number
        if (!/^\d{10}$/.test(tele_phone)) {
            return res.status(400).json({
                message: "Phone number must contain exactly 10 digits"
            });
        }

        // 6. Validate password
        if (
            password.length < 8 ||
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/\d/.test(password)
        ) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters, an uppercase letter, a lowercase letter and a number"
            });
        }

        // 7. Validate user role
        const assigned_roles = ["tenant", "landlord"];

        if (!assigned_roles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role selected"
            });
        }

        // 8. Check existing email
        const [existingUser] = await conn.query(
            `SELECT user_id FROM User_account WHERE email = ?`,
            [user_email]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        // 9. Check existing phone
        const [existing_tel_num] = await conn.query(
            `SELECT user_id FROM User_account WHERE phone = ?`,
            [tele_phone]
        );

        if (existing_tel_num.length > 0) {
            return res.status(409).json({
                message: "Phone number already exists"
            });
        }

        // 10. Hash password
        const pass_hash = await hashPassword(password);

        // 11. Insert user into database
        const [insert_user_data] = await conn.query(
            `INSERT INTO User_account
            (first_name, last_name, email, phone, user_password, user_role)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                fname,
                lname,
                user_email,
                tele_phone,
                pass_hash,
                role
            ]
        );

            
        // 12. Generate JWT
        const token = createToken(insert_user_data.insertId);

        // 13. Store JWT in an HttpOnly cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
            path: "/"
        });

        // 14. Send successful response
        return res.status(201).json({
            message: "Registration successful",
            user_id: insert_user_data.insertId
        });


    } catch (error) {

        // Handle duplicate email/phone race conditions
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email or phone number already exists"
            });
        }

        // Keep detailed error on server only
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Something went wrong during registration"
        });
    }
}
