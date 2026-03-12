import { useState, useEffect } from 'react';
import axios from 'axios';

const WIKI_API = 'https://en.wikipedia.org/w/api.php';

// Cache to avoid repeated API calls for the same temple
const imageCache = {};

/**
 * Custom hook: fetches a Wikipedia thumbnail for a given temple name.
 * Uses search API first to find the best matching page, then gets its image.
 * Returns { imageUrl, loading }
 */
const useWikiImage = (templeName) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!templeName) {
      setLoading(false);
      return;
    }

    // Check cache first
    if (imageCache[templeName]) {
      setImageUrl(imageCache[templeName]);
      setLoading(false);
      return;
    }

    const fetchImage = async () => {
      try {
        // Step 1: Search for the temple to find the correct Wikipedia page title
        const searchParams = {
          action: 'query',
          list: 'search',
          srsearch: templeName,
          format: 'json',
          origin: '*',
          srlimit: 1,
          utf8: 1,
        };
        const searchRes = await axios.get(WIKI_API, { params: searchParams });
        const searchResults = searchRes.data.query.search;

        if (searchResults.length === 0) {
          imageCache[templeName] = null;
          setLoading(false);
          return;
        }

        const bestTitle = searchResults[0].title;

        // Step 2: Get the page image using the resolved title
        const imgParams = {
          action: 'query',
          titles: bestTitle,
          prop: 'pageimages',
          piprop: 'thumbnail',
          pithumbsize: 500,
          format: 'json',
          origin: '*',
        };
        const { data } = await axios.get(WIKI_API, { params: imgParams });
        const pages = data.query.pages;
        const page = Object.values(pages)[0];
        const url = page?.thumbnail?.source || null;
        imageCache[templeName] = url;
        setImageUrl(url);
      } catch (err) {
        console.error('Wiki image fetch error:', err);
      }
      setLoading(false);
    };

    fetchImage();
  }, [templeName]);

  return { imageUrl, loading };
};

export default useWikiImage;