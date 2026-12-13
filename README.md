# adxtya-portfolio

My portfolio site: four projects I built while job hunting, a short note on how I work, and contact details.

Live at **https://adxtya-portfolio.vercel.app**

This is a separate site from my older one at adxtya.vercel.app, which is unchanged.

## What is here

- `index.html`, `styles.css`: the page. Plain HTML and CSS, no build step, no dependencies.
- `assets/shots/`: the four project screenshots. Resume Tailor and gouache are screenshots of the live apps; the Easy Apply prototype and the job market dashboard are screenshots of the pages in their own repos.
- `resume-aditya-singh-engineering.pdf` and `resume-aditya-singh-product.pdf`: the two resumes, served from this site.
- `projects/easy-apply-prototype/`: the clickable before/after prototype, copied from [adxtya-easyapply-teardown](https://github.com/adxtya-codes/adxtya-easyapply-teardown). That repo is the source of truth.
- `projects/job-market-dashboard/`: the analysis dashboard, copied from [adxtya-job-market-analysis](https://github.com/adxtya-codes/adxtya-job-market-analysis). That repo is the source of truth.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk also works, but the dashboard needs a server because it fetches `analysis.json`.

## Deploy

Any static host works. On Vercel:

```sh
vercel deploy --prod
```

The project name comes from the folder name, so keep the folder called `adxtya-portfolio` if you want the same URL.
