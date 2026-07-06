const { SitemapStream, streamToPromise } = require('sitemap');
const { createWriteStream } = require('fs');

async function generateSitemap() {
  const sitemap = new SitemapStream({ hostname: 'https://akkafoundation.in' });
  const writeStream = createWriteStream('./public/sitemap.xml');

  sitemap.pipe(writeStream);

  const links = [
    { url: '/', changefreq: 'daily', priority: 1.0 },
    { url: '/about', changefreq: 'weekly', priority: 0.8 },
    { url: '/gallery', changefreq: 'weekly', priority: 0.8 },
    { url: '/blogs', changefreq: 'weekly', priority: 0.7 },
    { url: '/empower', changefreq: 'weekly', priority: 0.6 },
    { url: '/education', changefreq: 'weekly', priority: 0.6 },
    { url: '/environment', changefreq: 'weekly', priority: 0.6 },
    { url: '/health', changefreq: 'weekly', priority: 0.6 },
    { url: '/art&culture', changefreq: 'weekly', priority: 0.6 },
    { url: '/project-Anandi', changefreq: 'weekly', priority: 0.6 },
    { url: '/water-conservation', changefreq: 'weekly', priority: 0.6 },
    { url: '/janjagar-sanvad', changefreq: 'weekly', priority: 0.6 },
    { url: '/drushti', changefreq: 'weekly', priority: 0.6 },
    { url: '/drushti-1', changefreq: 'weekly', priority: 0.6 },
    { url: '/drushti-2', changefreq: 'weekly', priority: 0.6 },
    { url: '/drushti-3', changefreq: 'weekly', priority: 0.6 },
    { url: '/drushti-4', changefreq: 'weekly', priority: 0.6 },
    { url: '/privacy-policy', changefreq: 'monthly', priority: 0.5 },
    { url: '/cookies-policy', changefreq: 'monthly', priority: 0.5 },
    { url: '/volunteer', changefreq: 'weekly', priority: 0.6 },
    { url: '/contact', changefreq: 'weekly', priority: 0.7 },
    { url: '/donate', changefreq: 'weekly', priority: 0.7 },
  ];

  links.forEach(link => sitemap.write(link));

  sitemap.end(); // important: close the sitemap stream after writing links

  await streamToPromise(sitemap); // ✅ pass sitemap stream here, not writeStream

  console.log('✅ Sitemap generated successfully!');
}

generateSitemap().catch(console.error);
