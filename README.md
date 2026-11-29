# Fatimah ALGhallab | Personal Portfolio

A bilingual (Arabic / English) personal portfolio website built with plain **HTML, CSS and JavaScript**.

موقع بورتفوليو شخصي ثنائي اللغة (عربي / إنجليزي) مبني بـ HTML و CSS و JavaScript فقط.

🔗 [Live Demo](https://fatimahghallab2-boop.github.io/Portfolio/)

![Portfolio preview](assets/images/preview.png)

---

## Features

- **Bilingual interface**: switch between English (LTR) and Arabic (RTL) with one button. The choice is saved in `localStorage`.
- **Responsive design**: works on desktop and mobile (layout adapts with a media query).
- **Dark theme** based on the Tokyo Night palette, defined with CSS variables.
- **Sections:** Hero, About & Education, Skills, Projects, Contact and Footer.
- **Working contact form** powered by [EmailJS](https://www.emailjs.com/) with success and error messages in both languages.
- **Hover effects and transitions** on buttons, skills, project cards and icons.
- **Downloadable CV** from the hero section.

## Built With

- HTML5
- CSS3 (Flexbox, Grid, CSS variables, logical properties, media queries)
- JavaScript (vanilla): language switching and form handling
- [EmailJS](https://www.emailjs.com/): sending form messages
- [Font Awesome](https://fontawesome.com/): icons
- Google Fonts: Outfit and IBM Plex Sans Arabic

No frameworks or libraries (no React, no Bootstrap).

## Project Structure

```
├── index.html
├── style.css
├── script.js
└── assets
    ├── images
    │   ├── heroPicture.png
    │   ├── fg-media.png
    │   ├── velvet-spice.png
    │   └── expense-tracker.png
    └── cv
        └── Fatimah_Alghallab_CV.pdf
```

## How the Language Switch Works

- Every translatable element has a `data-lang` attribute (for example `data-lang="home"`).
- `script.js` keeps a `translations` object with `en` and `ar` texts.
- `setLanguage(lang)` loops over all `[data-lang]` elements, fills in the matching text, and updates `lang` and `dir` on the `<html>` tag.
- CSS logical properties (such as `padding-inline` and `margin-inline`) make the layout flip automatically in RTL.

## Projects Featured

| Project | Description | Links |
|---|---|---|
| **FG Media** | Social media web app (register, login, posts, comments). Built with JavaScript and REST APIs using Axios. | [Live](https://fatimahghallab2-boop.github.io/fg-media/) · [Code](https://github.com/fatimahghallab2-boop/fg-media) |
| **Velvet & Spice** | Restaurant menu website with dynamic cards and category filtering. | [Live](https://fatimahghallab2-boop.github.io/Velvet-And-Spice/) · [Code](https://github.com/fatimahghallab2-boop/Velvet-And-Spice) |
| **Expense Tracker** | Expense tracking app using JavaScript and LocalStorage. | [Live](https://fatimahghallab2-boop.github.io/expense-tracker/) · [Code](https://github.com/fatimahghallab2-boop/expense-tracker) |

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/fatimahghallab2-boop/<repository-name>.git
   ```
2. Open the folder and double-click `index.html`, or use a local server such as the VS Code **Live Server** extension.

## Contact Form Setup (EmailJS)

The form uses EmailJS. To use your own account, update these values:

- `emailjs.init({ publicKey: "..." })` in `index.html`
- `serviceID` and `templateID` in `script.js`

The form fields use the names `name`, `email` and `message`, so the EmailJS template should use `{{name}}`, `{{email}}` and `{{message}}`.

## Author

**Fatimah ALGhallab**: Front-End Developer.

- GitHub: [fatimahghallab2-boop](https://github.com/fatimahghallab2-boop)
- LinkedIn: [Fatimah Alghallab](https://www.linkedin.com/in/fatima-alghalab-881a9a381)
