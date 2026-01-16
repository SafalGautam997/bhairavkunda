# Bhairabkunda Spring Water Website

A responsive React website showcasing Bhairabkunda Spring Water Pvt. Ltd., sourcing pure natural spring water from Sindhupalchowk, Nepal.

## Features

- **Bilingual Support**: Toggle between English and Nepali (नेपाली)
- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile devices
- **Multiple Pages**: Home, About, Products, and Contact pages with smooth navigation
- **Modern UI**: Clean, professional design using the Lora serif font family
- **FontAwesome Icons**: Beautiful icons throughout the site
- **Color Scheme**: Blue and red theme matching water branding
- **Logo Integration**: Company logo displayed in navbar

## Project Structure

```
BhairavKunda/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   ├── banner.jpg          (Place your banner image here)
│   │   ├── bhairavkunda.mp4    (Place your video file here)
│   │   └── README.md
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Products.jsx
│   │   ├── Products.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Required Assets

Before running the site, place the following files in the `src/assets/` folder:

1. **banner.jpg** - Hero banner image for the homepage
2. **bhairavkunda.mp4** - Video about Bhairav Kunda lake

## Installation & Setup

1. Dependencies are already installed. If you need to reinstall:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open your browser to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Runs tests (if configured)
- `npm run eject` - Ejects from Create React App (one-way operation)

## Technologies Used

- **React 19** - UI framework
- **React Router DOM** - Client-side routing
- **i18next & react-i18next** - Internationalization (English/Nepali)
- **FontAwesome** - Icon library
- **Lora Font** - Serif typography via Google Fonts
- **React Scripts** - Build tooling

## Language Toggle

Click the language button in the navbar to switch between:

- English
- नेपाली (Nepali)

The selected language persists across all pages.

## Color Palette

- Primary Blue: `#003366`
- Secondary Blue: `#0055A4`
- Accent Red: `#CC3333`
- Light Gray: `#F5F5F5`
- Text Gray: `#555`
- White: `#ffffff`

## Pages Overview

### Home

- Hero banner with overlay text
- Video player section
- Who We Are section
- What Makes Our Water Special (6 feature cards)
- Sustainability section
- Water Obsessed section
- Stories grid
- Recruitment section
- Find products section
- Footer with links

### About

- Company story and mission
- Core values display
- Community commitment information

### Products

- Product showcase (500ml, 1L, 5L bottles)
- Product features
- Bulk order information

### Contact

- Contact form
- Business information
- Location details

## Responsive Breakpoints

- Desktop: > 968px
- Tablet: 600px - 968px
- Mobile: < 600px

## Browser Support

Modern browsers including:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Links

- Facebook: https://www.facebook.com/p/Bhairabkunda-spring-water-pvtltd-100084533710767/
- Instagram: https://www.instagram.com/bhairab_kunda_spring_water/

## Author

Bhairabkunda Spring Water Pvt. Ltd.
