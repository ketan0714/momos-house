# Momos House Website

React + Vite site using the uploaded Momos House theme. Pages: Home, Menu, Our Story, Outlets, Contact, and a demo Admin panel at `/admin`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output goes to `dist/`. For single-page routing on the host, serve `index.html` for unknown paths (Netlify: a `_redirects` file containing `/* /index.html 200`; Vercel does this automatically).

## Project structure

```
src/
  main.jsx                 entry point, BrowserRouter, base styles
  App.jsx                  routes only
  data.js                  sample menu items and outlets (edit content here)
  components/
    Layout.jsx             header + page + footer wrapper
    Header.jsx             navigation and mobile menu
    Footer.jsx             footer
    PageHero.jsx           top banner used on inner pages
    FoodCard.jsx           menu item card
  pages/
    Home.jsx
    Menu.jsx
    About.jsx              Our Story
    Outlets.jsx
    Contact.jsx
    Admin.jsx              demo admin panel (not wrapped in Layout)
  styles/
    base.css               theme variables, reset, shared buttons and helpers
    header.css   footer.css   food.css
    home.css     menu.css     about.css
    outlets.css  contact.css  admin.css
```

Each component or page imports its own stylesheet, so a style change affects only that page or component.

## Still to confirm before launch

- Menu items, prices and photos are sample data.
- Outlet addresses, hours and phone numbers are placeholders.
- Contact phone, email and social links are not yet confirmed.
- Story copy is a placeholder until the business provides its history.
