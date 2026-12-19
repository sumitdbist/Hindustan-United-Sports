// Tells Bing and other IndexNow engines that the site's pages changed.
// Run after a production deploy: npm run indexnow -w client
const host = 'www.hindustanunitedsports.in';
const key = '6ca12b2083e908a9d3c351b35369aa5c'; // public; served at /<key>.txt

const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
