✦ My Todo List

A clean, responsive Todo List web app built with vanilla **HTML, CSS, and JavaScript** — no frameworks, no build tools. Just open `index.html` in a browser and go.

## 🔗 Live Demo
[View Project on Netlify](https://todo-list-afshedev10.netlify.app/)


## ✨ Features

- **Add, complete, and delete tasks** with a simple, intuitive interface
- **Categories** — tag tasks as Work , Personal , or Urgent , each with distinct color-coded badges
- **Priority levels** — Low, Medium, or High, with color-coded badges (green / yellow / red)
- **Search & filter** — instantly search tasks by keyword, and filter by category, priority, or completion status
- **Progress tracker** — a live progress bar and percentage showing how many tasks are completed
- **Dark / Light mode toggle** — switch themes with one click; preference is remembered between visits
- **Persistent storage** — tasks and settings (theme, search, filters) are saved in `localStorage`, so nothing is lost on refresh
- **Fully responsive** — works smoothly on mobile, tablet, and desktop

## 🎨 Design

Styled in a custom **Blue Cream & Vanilla Satin** color palette, with a soft layered gradient backdrop, satin-finish cards, and pill-shaped inputs/buttons. A matching dark mode is included with its own tuned color set.

## 📁 Project Structure

```
├── index.html   # Markup and page structure
├── style.css    # All styling, theming, and responsive layout
├── script.js    # App logic: tasks, filters, progress, theme, storage
└── README.md    # Project documentation
```

All three core files are kept fully separate — no inline styles or inline scripts for clarity and easy maintenance.

## 🚀 Getting Started

No installation or build step required.

1. Clone or download this repository
   ```bash
   git clone https://github.com/afshedev10-ak/Todo-List-.git
   ```
2. Open `index.html` in your browser

That's it — the app runs entirely client-side.

## 🛠️ Built With

- **HTML5** — semantic structure
- **CSS3** — custom properties (CSS variables) for theming, Flexbox for layout, media queries for responsiveness
- **JavaScript** — DOM manipulation, event handling, and the Web Storage API

## 📋 Usage

| Action | How |
|---|---|
| Add a task | Type a task, pick a category and priority, click **Add Task** (or press Enter) |
| Complete a task | Click the checkbox next to a task |
| Delete a task | Click the **Delete** button on a task |
| Search tasks | Type a keyword into the search bar |
| Filter tasks | Use the Category, Priority, or Status dropdowns |
| Toggle theme | Click the 🌙 / ☀️ button in the top-right corner |

## 💾 Data Persistence

All tasks and your last-used theme/search/filter settings are automatically saved to your browser's `localStorage`. Your list will still be there the next time you open the page — even after closing the browser.

> Note: Data is stored locally per-browser. Clearing your browser's site data will reset the list.

## 📄 License

This project is open source and available for personal or educational use.

---

Made with Care, one task at a time.
