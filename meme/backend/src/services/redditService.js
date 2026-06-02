import axios from 'axios';
import { memCache } from '../cache/memCache.js';
import logger from '../utils/logger.js';

const REDDIT_BASE_URL = 'https://www.reddit.com';
const FALLBACK_API_URL = 'https://meme-api.com';
const DEFAULT_SUBREDDITS = ['memes', 'dankmemes', 'me_irl'];
const CACHE_TTL_SECONDS = 600; // 10 minutes cache

/**
 * Shuffles an array in place
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Parse raw Reddit post into standardized Meme object
 */
function parseRedditPost(post) {
  const data = post.data;
  if (!data) return null;

  const url = data.url;
  const isImage = /\.(jpg|jpeg|png|gif)$/i.test(url) || 
                  (data.post_hint === 'image') || 
                  (data.preview && data.preview.images && data.preview.images.length > 0);

  if (!isImage || data.stickied) return null;

  // Resolve clean image url
  let cleanUrl = url;
  if (!/\.(jpg|jpeg|png|gif)$/i.test(cleanUrl) && data.preview?.images?.[0]?.source?.url) {
    cleanUrl = data.preview.images[0].source.url.replace(/&amp;/g, '&');
  }

  return {
    postLink: `${REDDIT_BASE_URL}${data.permalink}`,
    subreddit: data.subreddit,
    title: data.title,
    url: cleanUrl,
    author: `u/${data.author}`,
    ups: data.ups,
    nsfw: data.over_18 || false,
    spoiler: data.spoiler || false,
    createdUtc: data.created_utc
  };
}

/**
 * Fetch memes from Reddit JSON API (Direct)
 */
async function fetchDirectFromReddit(subreddit) {
  logger.info(`Attempting direct scrape from Reddit for r/${subreddit}`);
  const response = await axios.get(`${REDDIT_BASE_URL}/r/${subreddit}/hot.json?limit=100`, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'application/json',
      'Accept-Language': 'en-US,en;q=0.9'
    },
    timeout: 5000
  });

  const posts = response.data?.data?.children || [];
  return posts
    .map(parseRedditPost)
    .filter(meme => meme !== null);
}

/**
 * Fetch memes from public Meme-API proxy (Fallback)
 */
async function fetchFromFallbackProxy(subreddit) {
  logger.info(`Direct Reddit blocked or failed. Attempting fallback proxy for r/${subreddit}`);
  // Fetch maximum allowed from fallback (usually 50)
  const response = await axios.get(`${FALLBACK_API_URL}/gimme/${subreddit}/50`, {
    timeout: 8000
  });

  const memes = response.data?.memes || [];
  return memes.map(m => ({
    postLink: m.postLink,
    subreddit: m.subreddit,
    title: m.title,
    url: m.url,
    author: m.author.startsWith('u/') ? m.author : `u/${m.author}`,
    ups: m.ups,
    nsfw: m.nsfw || false,
    spoiler: m.spoiler || false,
    createdUtc: Math.floor(Date.now() / 1000)
  }));
}

/**
 * Fetch memes from a specific subreddit (with Dual-Layer Scraper)
 * @param {string} subreddit 
 * @returns {Promise<Array>}
 */
export async function fetchSubredditMemes(subreddit) {
  const cacheKey = `sub:${subreddit.toLowerCase()}`;
  
  if (memCache.has(cacheKey)) {
    logger.info(`Serving memes from cache for subreddit: r/${subreddit}`);
    return memCache.get(cacheKey);
  }

  let memes = [];
  try {
    // Layer 1: Try Direct Reddit Scrape
    memes = await fetchDirectFromReddit(subreddit);
  } catch (directError) {
    logger.warn(`Reddit direct fetch failed for r/${subreddit}: ${directError.message}`);
    
    // Layer 2: Fall back to public Meme API proxy
    try {
      memes = await fetchFromFallbackProxy(subreddit);
    } catch (fallbackError) {
      logger.error(`Fallback proxy fetch failed for r/${subreddit}: ${fallbackError.message}`);
      
      // If we have stale cache, return it
      const staleData = memCache.get(cacheKey);
      if (staleData) {
        logger.warn(`Returning stale cached data for r/${subreddit} after all fetch attempts failed`);
        return staleData;
      }
      throw new Error(`Failed to retrieve memes from r/${subreddit}. Both Reddit and fallback APIs failed.`);
    }
  }

  if (memes.length > 0) {
    memCache.set(cacheKey, memes, CACHE_TTL_SECONDS);
    logger.info(`Cached ${memes.length} memes for r/${subreddit}`);
  }

  return memes;
}

/**
 * Fetch a list of random memes from default subreddits
 * @param {number} count 
 * @returns {Promise<Array>}
 */
export async function fetchRandomMemes(count = 1) {
  const allMemes = [];
  
  // Fetch from all default subreddits concurrently
  const fetchPromises = DEFAULT_SUBREDDITS.map(sub => 
    fetchSubredditMemes(sub)
      .catch(err => {
        logger.error(`Subreddit fetch failed in random pool for r/${sub}:`, err.message);
        return [];
      })
  );

  const results = await Promise.all(fetchPromises);
  results.forEach(subMemes => allMemes.push(...subMemes));

  if (allMemes.length === 0) {
    // If concurrent subreddits failed, call fallback proxy directly for random
    logger.warn('Concurrent subreddit fetch empty. Trying global fallback proxy...');
    try {
      const response = await axios.get(`${FALLBACK_API_URL}/gimme/${count}`);
      const memes = response.data?.memes || [];
      return memes.map(m => ({
        postLink: m.postLink,
        subreddit: m.subreddit,
        title: m.title,
        url: m.url,
        author: m.author.startsWith('u/') ? m.author : `u/${m.author}`,
        ups: m.ups,
        nsfw: m.nsfw || false,
        spoiler: m.spoiler || false,
        createdUtc: Math.floor(Date.now() / 1000)
      }));
    } catch (err) {
      throw new Error('No memes found or Reddit API calls failed.');
    }
  }

  const shuffled = shuffleArray(allMemes);
  return shuffled.slice(0, count);
}
