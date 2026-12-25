
import { CONNECTION } from "../config/db_config.js";
import { verifyToken } from "../utils/token.js";

const conn = CONNECTION();

// Authenticate a logged-in user
export async function authenticateToken(req, res, next) {
    try {
        // 1. Get the JWT from the browser cookie
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required. Please log in."
            });
        }

        // 2. Verify the JWT
        let decodedToken;

        try {
            decodedToken = verifyToken(token);
        } catch (error) {
            res.clearCookie("token", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/"
            });

            return res.status(401).json({
                message: "Invalid or expired session. Please log in again."
            });
        }

        // 3. Find the user using the ID stored in the JWT
        const [existingUser] = await conn.query(
            `SELECT user_id, first_name, last_name, email, user_role
             FROM User_account
             WHERE user_id = ?`,
            [decodedToken.user_id]
        );

        if (existingUser.length === 0) {
            res.clearCookie("token", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/"
            });

            return res.status(401).json({
                message: "User account not found. Please log in again."
            });
        }

        // 4. Make the authenticated user available to controllers
        req.user = existingUser[0];

        next();

    } catch (error) {
        console.error("Authentication error:", error);

        return res.status(500).json({
            message: "An error occurred during authentication."
        });
    }
}


// Authorize users based on their roles
export function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required."
            });
        }

        if (!allowedRoles.includes(req.user.user_role)) {
            return res.status(403).json({
                message: "You do not have permission to access this resource."
            });
        }

        next();
    };
}
