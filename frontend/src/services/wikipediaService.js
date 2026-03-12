import axios from 'axios';

const WIKI_API = 'https://en.wikipedia.org/w/api.php';

/**
 * Search Wikipedia for temples or any query
 */
export const searchWikipedia = async (query) => {
  const params = {
    action: 'query',
    list: 'search',
    srsearch: query,
    format: 'json',
    origin: '*',
    srlimit: 12,
    utf8: 1,
  };

  const { data } = await axios.get(WIKI_API, { params });
  return data.query.search;
};

/**
 * Get a Wikipedia page summary (extract + thumbnail)
 */
export const getWikiPageSummary = async (title) => {
  const params = {
    action: 'query',
    titles: title,
    prop: 'extracts|pageimages|info',
    exintro: true,
    explaintext: true,
    piprop: 'thumbnail',
    pithumbsize: 400,
    inprop: 'url',
    format: 'json',
    origin: '*',
  };

  const { data } = await axios.get(WIKI_API, { params });
  const pages = data.query.pages;
  const page = Object.values(pages)[0];
  return page;
};

/**
 * Get multiple page summaries at once (for search results)
 */
export const getWikiPagesSummaries = async (titles) => {
  if (!titles.length) return [];
  
  const params = {
    action: 'query',
    titles: titles.join('|'),
    prop: 'extracts|pageimages|info',
    exintro: true,
    explaintext: true,
    piprop: 'thumbnail',
    pithumbsize: 400,
    inprop: 'url',
    format: 'json',
    origin: '*',
  };

  const { data } = await axios.get(WIKI_API, { params });
  const pages = data.query.pages;
  return Object.values(pages).filter(p => p.pageid);
};