
import JWT from "jsonwebtoken";

// Generate JWT token
export function createToken(user_id) {
    const user_token = JWT.sign(
        {
            user_id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    return user_token;
}


// Verify JWT token
export function verifyToken(token) {
    return JWT.verify(token, process.env.JWT_SECRET);
}
