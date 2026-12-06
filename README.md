# Frontend Mentor - Interactive card details form solution

This is a solution to the [Interactive card details form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-card-details-form-XpS8cKZDWw).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [Project structure](#project-structure)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Features implemented](#features-implemented)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Fill in the form and see the card details update in real-time
- Receive error messages when the form is submitted if:
  - Any input field is empty
  - The card number, expiry date, or CVC fields are in the wrong format
- View the optimal layout depending on their device's screen size
- See hover, active, and focus states for interactive elements on the page

### Screenshot

![Design preview for the Interactive card details form](./interactive-card-details-form-main/preview.jpg)

### Links

- Repository URL: [GitHub Repository](https://github.com/NihadJabrailov/Interactive-card-details-form)
- Live Site URL: [Add live site URL here](https://nihadjabrailov.github.io/Interactive-card-details-form/src/index.html)

## Project structure

```text
├── images/
│   ├── bg-card-back.png
│   ├── bg-card-front.png
│   ├── bg-main-desktop.png
│   ├── bg-main-mobile.png
│   ├── card-logo.svg
│   ├── favicon-32x32.png
│   └── icon-complete.svg
├── src/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## My process

### Built with

- Semantic HTML5 markup (`<picture>`, `<main>`, `<form>`, `<section>`)
- CSS custom properties (variables)
- Flexbox & CSS Grid
- Mobile-first responsive workflow (`clamp()`, `@media (min-width: 1024px)`)
- Vanilla JavaScript (DOM manipulation, real-time formatting & form validation)
- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) - Google Font

### Features implemented

- **Live Card Preview:** Typing into the form updates the cardholder name, formatted 16-digit card number, expiration date (`MM/YY`), and `CVC` in real time.
- **Cursor-Safe Card Number Formatting:** Automatically groups card number input into 4-character blocks while preserving cursor position.
- **Client-Side Validation:** Checks for empty fields (`"Can't be blank"`), non-numeric characters (`"Wrong format, numbers only"`), digit lengths, and valid months (`01–12`).
- **Completed State & Reset:** Displays the `"Thank you!"` confirmation view on valid submission and resets the form and card preview when `"Continue"` is clicked.

### What I learned

- Creating gradient input focus borders with rounded corners using `padding-box` and `border-box`:

```css
.inputField:focus {
  border: 1px solid transparent;
  background: linear-gradient(var(--white), var(--white)) padding-box,
    var(--active-gradient) border-box;
}
```

- Switching background assets cleanly between mobile and desktop viewports using the `<picture>` element:

```html
<picture class="backgroundImage">
  <source media="(min-width: 1024px)" srcset="../images/bg-main-desktop.png">
  <img src="../images/bg-main-mobile.png" alt="" aria-hidden="true">
</picture>
```

## Author

- GitHub - [@NihadJabrailov](https://github.com/NihadJabrailov)
