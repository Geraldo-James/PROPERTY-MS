
import { CONNECTION } from "../config/db_config.js";
import { verifyPassword } from "../utils/password_harsh.js";
import { createToken } from "../utils/token.js";

const conn = CONNECTION();

// ======================================
// USER LOGIN
// ======================================

export async function LogIn(req, res) {
    try {
        const {
            email,
            user_password,
            remember_me
        } = req.body;

        // 1. Validate input types
        if (
            typeof email !== "string" ||
            typeof user_password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input type."
            });
        }

        // 2. Clean email
        const user_email = email.trim().toLowerCase();

        // Do not trim the password. Spaces can be part of a password.
        const password = user_password;

        // 3. Check required fields
        if (!user_email || !password) {
            return res.status(400).json({
                message: "Email address and password are required."
            });
        }

        // 4. Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(user_email)) {
            return res.status(400).json({
                message: "Please provide a valid email address."
            });
        }

        // 5. Validate remember me value if supplied
        if (
            remember_me !== undefined &&
            typeof remember_me !== "boolean"
        ) {
            return res.status(400).json({
                message: "Invalid remember me value."
            });
        }

        // 6. Find user in database
        const [existingUser] = await conn.query(
            `SELECT user_id, first_name, last_name, email,
                    user_password, user_role
             FROM User_account
             WHERE email = ?`,
            [user_email]
        );

        // 7. Check whether account exists
        if (existingUser.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const user = existingUser[0];

        // 8. Verify submitted password against stored hash
        const isMatch = await verifyPassword(
            password,
            user.user_password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // 9. Generate JWT
        const token = createToken(user.user_id);

        // 10. Store JWT in an HttpOnly cookie
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        };

        // Remember me keeps the cookie for 24 hours.
        // Otherwise, it is a browser-session cookie.
        if (remember_me === true) {
            cookieOptions.maxAge = 24 * 60 * 60 * 1000;
        }

        res.cookie("token", token, cookieOptions);

        // 11. Send successful response
        return res.status(200).json({
            message: "Login successful.",
            user: {
                user_id: user.user_id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                user_role: user.user_role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong during login."
        });
    }
}
