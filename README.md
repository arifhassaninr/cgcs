# Career Gap Certificate Solutions

Four static pages with a shared stylesheet, a local hero image, and WhatsApp contact links. There are no dependencies to install and no server-side runtime.

## Preview and deploy

1. Preview locally by opening `public/index.html`.
2. Extract the ZIP, push its contents to a Git repository, and import the repository in Vercel with the **Other** framework preset. Use the build command and output directory from `vercel.json`.
3. The build uses the Vercel production domain for the canonical URLs, sitemap, and homepage site-name data. To select a specific custom domain, add `SITE_URL` as a production environment variable with the full HTTPS origin and redeploy. With Vercel system variables disabled, specify `SITE_URL` explicitly.
4. For a local SEO build, set `SITE_URL` to your production HTTPS origin in the shell and run `node build.mjs`. The publishable files are generated in `dist/`.

## Launch checklist

| # | Item | CGC status or action |
|---|---|---|
| 1 | Check indexing rules | The HTML has no `noindex`. After deploying, check the production HTTP response for any host-added `X-Robots-Tag` and confirm the site is publicly accessible. |
| 2 | Google Search Console | Verify the live property. A URL-prefix property works for the production URL. Verify via DNS when using a domain property. |
| 3 | Sitemap | With the production URL available at build time, the build generates `/sitemap.xml` and adds it to `/robots.txt`. Submit the sitemap in Search Console. |
| 4 | Homepage indexing | In the verified Search Console property, inspect the homepage and request indexing. Google determines whether and when it is indexed. |
| 5 | Bing Webmaster Tools | Add the production URL, or import its verified Search Console property, and submit the sitemap. |
| 6 | Analytics | Connect a GA4 web stream when the business provides a measurement ID and its tracking preferences. |
| 7 | Google Business Profile | Check eligibility first. An online-only business is ineligible. |
| 8 | HTTPS | Test the production HTTPS URL and confirm the HTTP URL redirects to it. |
| 9 | Mobile | Open all four production pages on a phone. Check layout, navigation, FAQ, and WhatsApp handoff. |
| 10 | Titles | All four pages already have distinct titles and descriptions. |
| 11 | Favicon | The 64 × 64 favicon is linked from every page. |
| 12 | Site name | The production build adds homepage `WebSite` data for Career Gap Certificate Solutions. |
| 13 | Redirects | If this replaces a live website, map each old address to its matching new page before adding permanent redirects. |
| 14 | Speed | Run the production homepage and a service page through PageSpeed Insights in mobile mode. |
| 15 | ChatGPT search crawler | The included `robots.txt` explicitly allows `OAI-SearchBot`. |

## Grok résumé review

Add `XAI_API_KEY` to your project's server-side Vercel environment variables and redeploy. The optional `XAI_MODEL` overrides the default `grok-4.7`. The review only works on Vercel (or using a function-capable local dev server), with an enabled xAI API account. It accepts PDF résumés up to 2 MB. The handler requests response storage to be disabled and attempts to delete the temporary xAI file after the request. Visitors must expressly consent before transmitting the PDF. Configure a rate-limit rule for POST requests to `/api/resume-review` before public promotion to control API usage.
