This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm install
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.


# Building

```bash
npm run build
```

the succes :
```bash
> melnyk-artem-homepage@0.1.0 build
> next build && next export

 ✓ Linting and checking validity of types    
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
Browserslist: caniuse-lite is outdated. Please run:
  npx browserslist@latest --update-db
  Why you should do it regularly: https://github.com/browserslist/browserslist#browsers-data-updating
 ✓ Creating an optimized production build    
 ✓ Compiled successfully
   Collecting page data  ..Building Search Index!
Building Search Index!
   Collecting page data  ...Building Search Index!
Building Search Index!
Building Search Index!
 ✓ Collecting page data    
   Generating static pages (0/21)  [    ]Collaborating with ChatGPT to Generate PlantUML Diagrams.md
five-most-useful-features-of-an-electrical-vehicle.md
how-ChatGPT-can-assist-software-developer-in-his-every-day-activities.md
hot-tech-topics-for-2023-according-to-ChatGPT.md
how-to-improve-people-engagement-in-the-work-meeting.md
Building Search Index!
Building Search Index!
   Generating static pages (4/21)  [=   ] 
how-to-run-user-program-when-the-raspberry-pi-boots..md
quantum-computing-for-robotics.md
usage-of-make_shared-in-modern-C++.md
will-the-robot-dance-in-2023.md
Building Search Index!
Building Search Index!
Building Search Index!
As-software-developer-C++-11-when-I-should-use-keyword-noexcept-in-lambda-functions.md
Building Search Index!
Building Search Index!
Building Search Index!
   Generating static pages (11/21) [==  ] 
Building Search Index!
As-software-developer-C++-11-when-I-should-use-keyword-const.md
As-software-developer-C++-11-difference-static-const-and-const-static.md
software-engineer-celad.md
research-and-development-engineer-qenvi.md
software-engineer-amadeus.md
 ✓ Generating static pages (21/21) 
   Finalizing page optimization  ..Building Search Index!
Building Search Index!
Building Search Index!
 ✓ Finalizing page optimization    

Route (pages)                                                                                              Size     First Load JS
┌ ● / (359 ms)                                                                                             1.37 kB         108 kB
├   /_app                                                                                                  0 B            79.4 kB
├ ○ /404                                                                                                   181 B          79.5 kB
├ λ /api/hello                                                                                             0 B            79.4 kB
├ ● /blogs (387 ms)                                                                                        1.13 kB         107 kB
├ ● /blogs/[slug] (2273 ms)                                                                                1.19 kB         107 kB
├   ├ /blogs/As-software-developer-C++-11-when-I-should-use-keyword-const (488 ms)
├   ├ /blogs/As-software-developer-C++-11-when-I-should-use-keyword-noexcept-in-lambda-functions (419 ms)
├   ├ /blogs/As-software-developer-C++-11-difference-static-const-and-const-static (398 ms)
├   ├ /blogs/Collaborating with ChatGPT to Generate PlantUML Diagrams
├   ├ /blogs/five-most-useful-features-of-an-electrical-vehicle
├   ├ /blogs/hot-tech-topics-for-2023-according-to-ChatGPT
├   ├ /blogs/how-ChatGPT-can-assist-software-developer-in-his-every-day-activities
├   └ [+5 more paths]
├ ● /portfolios (377 ms)                                                                                   796 B           107 kB
└ ● /portfolios/[slug] (1547 ms)                                                                           877 B           107 kB
    ├ /portfolios/research-and-development-engineer-inria (405 ms)
    ├ /portfolios/research-and-development-engineer-qenvi (388 ms)
    ├ /portfolios/software-engineer-amadeus (380 ms)
    └ /portfolios/software-engineer-celad (374 ms)
+ First Load JS shared by all                                                                              85.6 kB
  ├ chunks/framework-0c7baedefba6b077.js                                                                   45.3 kB
  ├ chunks/main-b21f03ef96b71999.js                                                                        32.8 kB
  ├ chunks/pages/_app-73d8fe2697958020.js                                                                  309 B
  ├ chunks/webpack-3617322d1c7e7eea.js                                                                     960 B
  └ css/21f5d099bb0c4e03.css                                                                               6.23 kB

λ  (Server)  server-side renders at runtime (uses getInitialProps or getServerSideProps)
○  (Static)  automatically rendered as static HTML (uses no initial props)
●  (SSG)     automatically generated as static HTML + JSON (uses getStaticProps)

 ⚠ "next export" is no longer needed when "output: export" is configured in next.config.js https://nextjs.org/docs/advanced-features/static-html-export
Export successful. Files written to /home/----/Personal/melnyk.ovh/homepage-nextjs/o
```


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## reminder build
```bash
npm run build
```

## ftp

```bash

depp.sh
