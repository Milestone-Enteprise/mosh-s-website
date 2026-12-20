
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

function authenticate(req, res, next) {
    const authorization = req.get("Authorization");
    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access denied you are not authorized",
        });
    }

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not configured");
        return res.status(500).json({
            message: "Authentication is not configured",
        });
    }

    const token = authorization.slice("Bearer ".length).trim()|| req.cookies.accessToken;
    if (!token) {
        return res.status(401).json({
            message: "A valid Bearer token is required",
        });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: "Invalid or expired token",
            });
        }

        console.error("JWT verification failed:", error);
        return res.status(500).json({
            message: "Unable to authenticate this request",
        });
    }
}

export default authenticate;

