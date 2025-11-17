import express from "express";


import { verifyToken } from '../utils/middlewares/verifyToken.js';

import { signIn } from '../controllers/signIn.js';
import { signUp } from '../controllers/signUp.js';
import { displayHome } from '../controllers/displayHome.js';
import { getUserById, getUsers, getUserDesc } from '../controllers/getUser.js';
import { updateUser } from '../controllers/updateUser.js';
import { deleteUser } from '../controllers/deleteUser.js';


const router = express.Router();


router.get('/', displayHome);
router.post('/signin', signIn);
router.post('/signup', signUp);
router.get('/users', verifyToken, getUserDesc)
router.get('/users/:id', verifyToken, getUsers)
router.put('/users/:id', verifyToken, updateUser)
router.delete('/users/:id', verifyToken, deleteUser)


export default router;