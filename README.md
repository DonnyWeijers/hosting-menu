# Hosting menu

A React app that shows the hosting options per environment. I built it in 2019/2020 during my internship at Redkiwi, as an internal menu on real data. In this public copy all data is replaced with lorem ipsum and made-up words, and the commit history is removed.

The code dates from that time: it uses React 16 and Create React App (`react-scripts` 3.3.0).

## Run it

`react-scripts` 3 needs the OpenSSL legacy provider on Node 17 and newer. Without it the build stops with `ERR_OSSL_EVP_UNSUPPORTED`.

```bash
npm ci
export NODE_OPTIONS=--openssl-legacy-provider
npm start        # development server on http://localhost:3000
npm run build    # production build in build/
```

There are no tests.

## Where things are

| Path | What |
|---|---|
| `src/data/hostingData.js` | All texts, tables and buttons |
| `src/contexts/HostingContext.js` | The current choices: environment, hosting type, CMS, supplier |
| `src/components/` | Header, main page, buttons, tables, footer |
