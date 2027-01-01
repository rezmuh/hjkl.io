import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

// In the order of the menu. The home page list and the street (scene.js) follow the same order.
const APPS = ['Hulahoop', 'Minus', 'Inkeri'];
// A post about every app. It shows up under Updates on each app's page too.
const ALL = 'All apps';

export default function (config) {
  config.addPassthroughCopy({ 'src/static': '/' });
  config.addPassthroughCopy('src/blog/**/*.{png,jpg,jpeg,gif,webp,svg,mp4}');
  config.addWatchTarget('src/static');

  // Posts marked "draft: true" show up in "npm run dev" and are left out of "npm run build".
  config.addPreprocessor('drafts', 'md', data => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === 'build') return false;
  });

  // Screenshots live in src/static/shots. A missing one is a marked box in "npm run dev" and is left out of the live site.
  config.addFilter('shotExists', file => existsSync(`src/static/shots/${file}`));
  config.addGlobalData('apps', APPS);
  config.addGlobalData('preview', process.env.ELEVENTY_RUN_MODE !== 'build' || Boolean(process.env.PREVIEW));
  config.addWatchTarget('src/static/shots');

  // Newest first. A post with a missing or misspelled app name stops the build.
  config.addCollection('posts', api => {
    const posts = api.getFilteredByGlob('src/blog/*.md').reverse();
    for (const p of posts) {
      if (!p.data.title) throw new Error(`${p.inputPath}: add a title`);
      if (![...APPS, ALL].includes(p.data.app)) throw new Error(`${p.inputPath}: app must be one of ${[...APPS, ALL].join(', ')}`);
    }
    return posts;
  });

  // Browsers may keep an old copy of a file for hours. A new address for each change stops a new page from using old styles or scripts.
  config.addFilter('fresh', file => `${file}?v=${createHash('sha256').update(readFileSync(`src/static/${file}`)).digest('hex').slice(0, 8)}`);

  // Pages whose address ends in a slash get a redirect to the real one (slash.njk).
  config.addCollection('slashless', api => api.getAll().filter(p => p.url?.endsWith('.html') && p.url !== '/404.html'));

  // GitHub Pages serves blog/name.html at /blog/name, so links leave out the .html.
  config.addFilter('clean', url => url.replace(/\.html$/, ''));
  config.addFilter('publicUrl', url => 'https://hjkl.io' + url.replace(/\.html$/, ''));
  config.addFilter('json', data => JSON.stringify(data).replace(/</g, '\\u003c'));
  config.addFilter('about', (posts, app) => posts.filter(p => p.data.app === app || p.data.app === ALL));
  config.addFilter('day', d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }));
  config.addFilter('isoDay', d => d.toISOString().slice(0, 10));

  return {
    dir: { input: 'src', output: '_site' },
    // Posts are plain Markdown, so code samples may contain {{ }} safely.
    markdownTemplateEngine: false,
  };
}
