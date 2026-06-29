# Project 3 – Interactive Web Elements

A small front-end project built for the "Interactive Web Elements" task. It uses plain HTML, CSS, and JavaScript (no frameworks) to demonstrate event handling and DOM manipulation.

## Features

- **Dark Mode Toggle** – switches the whole page theme between light and dark, and remembers your choice using `localStorage`.
- **Click Counter** – increment, decrement, and reset a number on the page using buttons.
- **FAQ Accordion** – click a question to expand/collapse its answer.
- **Mini To-Do List** – add tasks, click a task to mark it done (strikethrough), remove tasks with the ✕ button.

## Files

```
project3/
├── index.html   # page structure
├── style.css    # styling + dark mode variables
└── script.js    # all the interactive logic
```

## How to run

Just open `index.html` in any browser. No build step or server needed.

## What it's practicing

- `addEventListener` for clicks and keypress events
- Updating the DOM with `textContent` (instead of `innerHTML`, to avoid XSS issues)
- Creating elements dynamically with `document.createElement` / `appendChild`
- Toggling classes with `classList.toggle` for state-driven styling
- Basic use of `localStorage` to persist a user preference

## Possible improvements

- Save the to-do list to `localStorage` too, so it survives a page reload
- Add simple animations when items are added/removed
- Add a character limit / validation message for the to-do input
