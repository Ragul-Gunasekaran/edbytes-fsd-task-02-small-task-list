# Small Task List (EdBytes FSD-02)

A clean, responsive task list web application built with vanilla HTML, CSS, and JavaScript using the official EdBytes **TASK-FSD-02** starter pack.

## Project Overview

This project implements a lightweight personal task list that allows users to add tasks, remove individual tasks, and keep their list saved in the browser across page refreshes. It preserves the starter pack's `localStorage` save/load pattern (`practice-tasks` key) and safe DOM rendering with `textContent` while presenting a minimal, accessible, mobile-friendly interface.

- **Live Demo:** https://ragul-gunasekaran.github.io/edbytes-fsd-task-02-small-task-list/
- **Source Repository:** https://github.com/Ragul-Gunasekaran/edbytes-fsd-task-02-small-task-list

## Features

- **Add tasks:** Enter a task description (up to 200 characters) and submit via the **Add task** button or the `Enter` key.
- **Input validation:** Empty and whitespace-only entries are rejected with an inline error message and `aria-invalid="true"` state.
- **Clear and focus flow:** After adding or deleting a task, the input field is cleared (on add), validation state is reset, and focus returns to the input for smooth keyboard use.
- **Delete individual tasks:** Every task item has its own **Delete** button with a descriptive `aria-label` that removes only that task.
- **Persistent storage:** Uses `localStorage` (`practice-tasks` key) via `loadTasks()` and `save()` helpers to persist every add/delete change and safely recover from missing or invalid stored data.
- **Safe rendering:** Displays task text via `textContent` rather than `innerHTML` so HTML characters render safely as plain text.
- **Empty state & live count:** Shows a clear empty-state message when no tasks exist and updates the task counter pill dynamically.
- **Responsive design:** Clean white-and-navy layout that adapts smoothly across desktop (`1440px`), tablet (`768px`), and mobile (`375px`) screens without horizontal overflow.

## Technologies Used

- HTML5 (semantic landmarks, accessible form labels, `role="status"` live region)
- CSS3 (CSS custom properties, Flexbox, responsive media query, visible focus states)
- Vanilla JavaScript (ES6+, DOM API, `localStorage`)
- Zero external libraries or build steps

## Project Structure

```text
edbytes-fsd-task-02-small-task-list/
├── index.html          # Application markup and form structure
├── style.css           # Clean white-and-navy responsive styling
├── app.js              # Task state, validation, rendering, and localStorage helpers
├── README.md           # Project documentation and testing report
├── LICENSE.txt         # Starter pack CC0 1.0 license notice
├── START-HERE.md       # Official starter pack instructions
├── EXAMPLE-OUTPUT.md   # Starter pack target output notes
├── PASS-CHECKLIST.md   # Required checks checklist
└── guide.md            # Starter pack reference guide
```

## Installation & Running Locally

No package installation or build tools are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Ragul-Gunasekaran/edbytes-fsd-task-02-small-task-list.git
   cd edbytes-fsd-task-02-small-task-list
   ```

2. Open `index.html` directly in a modern browser, **or** serve it with a local static server:

   ```bash
   python -m http.server 4173 --bind 127.0.0.1
   ```

   Then visit `http://127.0.0.1:4173/`.

## Testing Report

Automated functional, persistence, error-recovery, and responsive layout tests were executed in Google Chrome (`159.0.8154.113`) via Chrome DevTools Protocol against a local static server (`http://127.0.0.1:4173/`):

| Check | Scenario | Expected Result | Status |
| :--- | :--- | :--- | :--- |
| Add via button | Add `Buy groceries` via **Add task** | Appears immediately, input clears, count updates to `1 task` | Pass |
| Add multiple & `Enter` | Add `Finish lab report` and submit `<b>Literal HTML check</b>` with `Enter` | All 3 tasks render in order (`3 tasks`); HTML renders as plain text | Pass |
| Empty & whitespace validation | Click **Add task** with empty input and press `Enter` with `"   "` | Rejected with inline error (`aria-invalid="true"`); count stays `0 tasks` | Pass |
| Delete single task | Delete `Finish lab report` individually | Only selected task is removed; `2 tasks` remain; `aria-invalid` resets | Pass |
| Delete all individually | Delete all remaining tasks one by one | Count returns to `0 tasks`, empty state returns, `localStorage` stores `[]` | Pass |
| Refresh persistence | Reload after adding and after deleting tasks | Saved tasks persist across refresh; deleted tasks stay deleted | Pass |
| Storage recovery | Store `{bad-json` and mixed array `["  Saved task  ", "", 123, null]` | Recovers without JS errors; filters/trims valid task strings | Pass |
| Desktop (`1440px`) | Render task list with long unbroken URL string | `scrollWidth` 1440 / `innerWidth` 1440 (`0px` overflow) | Pass |
| Tablet (`768px`) | Render task list with long unbroken URL string | `scrollWidth` 768 / `innerWidth` 768 (`0px` overflow) | Pass |
| Mobile (`375px`) | Render task list with long unbroken URL string | `scrollWidth` 375 / `innerWidth` 375 (`0px` overflow); stacked form | Pass |
| Console & network | Inspect runtime exceptions, console errors, and HTTP responses | 0 console errors, 0 JS exceptions, 0 failed/404 requests | Pass |

## What I Learned

Pairing DOM updates with `localStorage` persistence through dedicated `loadTasks()`, `save()`, and `render()` helpers keeps the interface synchronized with saved browser data across refreshes and makes recovery from missing or malformed stored data predictable. Validating trimmed input prevents blank entries, rendering user text with `textContent` avoids unsafe HTML interpretation, and explicit `[hidden] { display: none; }` rules prevent Flexbox layouts from overriding the HTML `hidden` attribute.
