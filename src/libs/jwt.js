import { SECRET_TOKEN } from "../config.js";
import jwt from 'jsonwebtoken'

export function createAccesContent(payload) {
    return new Promise((resolve, reject) => {
        jwt.sign(
            payload,
            SECRET_TOKEN, // String para nombrar al token
            {
                expiresIn: '1d' // Tiempo en el que el token expira
            },
            (err, token) => {
                if (err) reject(err);
                resolve(token)
            }
        )
    })
} 