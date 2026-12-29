import express from 'express'
import { protect } from '../middleware/AuthMiddleware.js';
import { getUserData, storeRecentSearchCities } from '../Controller/UserController.js';

const userRoutes = express.Router();

userRoutes.get('/', protect, getUserData);
userRoutes.post('/store-recent-search', protect, storeRecentSearchCities);

export default userRoutes;