const SITE = { '@type': 'Organization', name: 'hjkl.io', url: 'https://hjkl.io/' };

// The first paragraph of the post, as plain text, cut at a word to fit a search result.
const opening = markdown => {
  const text = markdown.trim().split(/\n\s*\n/).find(p => /^[^#>`|!\-*]/.test(p)) || '';
  const plain = text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ');
  return plain.length <= 155 ? plain : plain.slice(0, 155).replace(/\s+\S*$/, '') + '…';
};

export default {
  layout: 'post.njk',
  permalink: data => `blog/${data.page.fileSlug}.html`,
  root: '../',
  eleventyComputed: {
    description: data => data.description || opening(data.page.rawInput || ''),
    structured: data => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: data.title,
      datePublished: data.page.date?.toISOString().slice(0, 10),
      url: `https://hjkl.io/blog/${data.page.fileSlug}`,
      about: (data.app === 'All apps' ? data.apps : [data.app]).map(name => ({ '@type': 'SoftwareApplication', name })),
      author: SITE,
      publisher: SITE,
    }),
  },
};
