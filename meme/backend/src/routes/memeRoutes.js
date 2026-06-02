import { Router } from 'express';
import * as memeController from '../controllers/memeController.js';

const router = Router();

// 1. Get default random memes from standard pool
router.get('/', memeController.getDefaultMemes);

// 2. Get random memes pool with custom count (declared before subreddit route to avoid clashes)
router.get('/random/:count', memeController.getRandomMemes);

// 3. Get memes from specific subreddit with optional count
router.get('/:subreddit', memeController.getSubredditMemes);
router.get('/:subreddit/:count', memeController.getSubredditMemes);

export default router;
