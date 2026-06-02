import * as redditService from '../services/redditService.js';
import logger from '../utils/logger.js';

// Default count when not specified
const DEFAULT_COUNT = 12;
const MAX_COUNT = 50;

/**
 * Get memes from random default subreddits
 */
export async function getDefaultMemes(req, res, next) {
  try {
    const limit = parseInt(req.query.count, 10) || DEFAULT_COUNT;
    const count = Math.min(limit, MAX_COUNT);
    
    logger.info(`Controller: getDefaultMemes count=${count}`);
    const memes = await redditService.fetchRandomMemes(count);
    
    res.json({
      success: true,
      count: memes.length,
      memes
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get memes from a specific subreddit
 */
export async function getSubredditMemes(req, res, next) {
  try {
    const { subreddit } = req.params;
    const limit = parseInt(req.params.count || req.query.count, 10) || DEFAULT_COUNT;
    const count = Math.min(limit, MAX_COUNT);

    logger.info(`Controller: getSubredditMemes sub=${subreddit} count=${count}`);
    
    // Safety check if user passed "random" as subreddit (route disambiguation should handle this, but just in case)
    if (subreddit.toLowerCase() === 'random') {
      const memes = await redditService.fetchRandomMemes(count);
      return res.json({
        success: true,
        count: memes.length,
        memes
      });
    }

    const allMemes = await redditService.fetchSubredditMemes(subreddit);
    
    // Slice the memes to return the requested count
    // We can also shuffle them slightly so each refresh feels dynamic
    const shuffled = [...allMemes].sort(() => 0.5 - Math.random());
    const memes = shuffled.slice(0, count);

    res.json({
      success: true,
      subreddit,
      count: memes.length,
      memes
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get specific number of random memes
 */
export async function getRandomMemes(req, res, next) {
  try {
    const countParam = parseInt(req.params.count, 10) || DEFAULT_COUNT;
    const count = Math.min(countParam, MAX_COUNT);

    logger.info(`Controller: getRandomMemes count=${count}`);
    const memes = await redditService.fetchRandomMemes(count);

    res.json({
      success: true,
      count: memes.length,
      memes
    });
  } catch (error) {
    next(error);
  }
}
