import jwt from 'jsonwebtoken'
import bycrypt from 'bcrypt'

import { pool } from '../db/connection.js'
import { JWT_SECRET } from '../keys/keys.js'


export const signIn = async (req, res) => {
    const { email, password } = req.body; 
    pool.query('SELECT * FROM users WHERE email = $1', [email], async (error, results) => {
        if (error) {
            throw error;
        }

        const resultFind = results.rows;
        if (resultFind.length < 1 ) {
            return res.status(400).json({ message: 'Autenticación fallida. Usuario no encontrado.' });
        }

        const userFind = resultFind[0];

        const isPasswordValid = await bycrypt.compare(password, userFind.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Autenticación fallida. Contraseña incorrecta.' });
        }

        const _jwt = jwt.sign(
            {
                id: userFind.id,
            },
            JWT_SECRET,
            {
                expiresIn: '1h',
            }
        );  

        return res.status(200).json({success: true, message: 'Autenticación exitosa.',_jwt, userFind});
        }
    );

}