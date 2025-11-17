import { pool } from "../db/connection.js";


export const getUsers = async (req, res) => {
    const { order } = req.query;
    if (order === 'asc') {
        return await getUserAsc(req, res);
    } await getUserDesc(req, res);
}

export const getUserDesc = (req, res) => {
    pool.query('SELECT * FROM users ORDER BY id DESC', (error, results) => {
        if (error) {
            throw error
        }

        const resultsFind = results.rows;
        const resultsLength = resultsFind.length ?? 0;

        res.status(200).json({ success: true, message: `usuarios encontrados: ${resultsLength}`, resultsFind });
    })
}

export const getUserAsc = (req, res) => {
    pool.query('SELECT * FROM users ORDER BY id ASC', (error, results) => {
        if (error) {
            throw error
        }

        const resultsFind = results.rows;
        const resultsLength = resultsFind.length ?? 0;

        res.status(200).json({ success: true, message: `usuarios encontrados: ${resultsLength}`, resultsFind });
    })
}

export const getUserById = (req, res) => {
    const id = parseInt(req.params.id)

    pool.query('SELECT * FROM users WHERE id = $1', [id], (error, results) => {
        if (error) {
            throw error
        }
        res.status(200).json(results.rows[0]); 
    })
}