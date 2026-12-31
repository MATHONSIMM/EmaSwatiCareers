// Builds the React app into wwwroot/app, plus a static preview in ../preview.
import esbuild from 'esbuild';
import fs from 'node:fs';
const opts = { entryPoints: { site: 'src/main.jsx' }, outdir: '../wwwroot/app', bundle: true, minify: true, format: 'iife', target: 'es2021',
  jsx: 'automatic', loader: { '.woff2': 'file' }, assetNames: 'fonts/[name]', define: { 'process.env.NODE_ENV': '"production"' } };
if (process.argv.includes('--watch')) { const c = await esbuild.context(opts); await c.watch(); console.log('watching'); }
else {
  fs.rmSync('../wwwroot/app', { recursive: true, force: true });
  await esbuild.build(opts);
  const data = JSON.stringify(JSON.parse(fs.readFileSync('../Data/site.json', 'utf8'))).replace(/</g, '\\u003c');
  fs.rmSync('../preview', { recursive: true, force: true });
  fs.cpSync('../wwwroot/app', '../preview/app', { recursive: true });
  fs.cpSync('../wwwroot/img', '../preview/img', { recursive: true });
  fs.copyFileSync('../wwwroot/sw.js', '../preview/sw.js');
  // The static copy uses # links, so the app shortcuts need them too.
  fs.writeFileSync('../preview/manifest.webmanifest', fs.readFileSync('../wwwroot/manifest.webmanifest', 'utf8').replace(/"url": "\.\//g, '"url": "./#'));
  fs.writeFileSync('../preview/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>EmaSwati Careers</title>
<meta name="claude:search" content="Working preview of a careers website for Eswatini: search sample vacancies, read career guides, build a CV, switch careers, and open the job seeker, employer and admin portals. Blue, red and yellow design with a photo hero. A job board and career centre.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Jobs, internships and career advice for Eswatini. Demo site with sample vacancies.">
<meta name="robots" content="noindex">
<meta property="og:title" content="EmaSwati Careers">
<meta property="og:description" content="Connecting Talent to Opportunity. Demo site with sample vacancies.">
<meta name="theme-color" content="#073B8C">
<link rel="icon" type="image/png" href="img/icon-64.png">
<link rel="apple-touch-icon" sizes="180x180" href="img/app-180.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="EmaSwati">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<link rel="stylesheet" href="app/site.css">
</head>
<body>
<div id="root"><p style="padding:40px 16px;font-family:sans-serif">Opening EmaSwati Careers...</p></div>
<script type="application/json" id="site-data">${data}</script>
<script>window.ES_MODE='preview';window.ES_IMG='img/';</script>
<script src="app/site.js"></script>
</body>
</html>
`);
  console.log('built', fs.statSync('../wwwroot/app/site.js').size);
}
