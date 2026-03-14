# Interactive Q&A Webpage

A simple FAQ-style webpage built using HTML, CSS, and JavaScript with Object-Oriented Programming (OOP) principles.

---

## 📁 Project Structure

```
project/
│
├── index.html      → Page structure
├── style.css       → Styling and animations
├── script.js       → OOP JavaScript logic
└── README.md       → Project documentation
```

---

## 🚀 How to Run

1. Download all 4 files into the same folder
2. Open `index.html` in any web browser
3. No installation or setup required

---

## ✨ Features

- Click a question to show or hide the answer
- Smooth expand and collapse animation
- `+` icon rotates when an answer is open
- 5 question-answer pairs
- All Q&A items generated dynamically using JavaScript

---

## 📋 Assignment Requirements Covered

| Requirement | How It's Done |
|---|---|
| Semantic HTML elements | `<div>` used to group each Q&A pair |
| At least 3 Q&A pairs | 5 pairs included |
| Bold question styling | `font-weight: bold` in CSS |
| Pointer cursor on hover | `cursor: pointer` in CSS |
| Answers hidden by default | `max-height: 0` in CSS |
| Smooth animation | `transition: max-height 0.4s ease` |
| `+` / `-` visual cue | `+` icon rotates 45° using CSS transform |
| Event listeners on questions | `addEventListener("click", ...)` |
| Toggle answer visibility | `classList.add/remove("open")` |
| Update visual cue on click | Handled inside `updateCue()` method |
| `QAItem` class | Defined in `script.js` |
| `toggleVisibility()` method | Flips `isOpen` state |
| `updateCue()` method | Syncs CSS class to state |
| `render()` method | Builds and returns HTML element |
| Array of QAItem instances | `qaData[]` array in `script.js` |
| Dynamically generated sections | `forEach` loop renders all items |

---

## 🧠 OOP Concepts Used

**Class:** `QAItem`

| Member | Type | Purpose |
|---|---|---|
| `question` | Property | Stores the question text |
| `answer` | Property | Stores the answer text |
| `isOpen` | Property | Tracks if the answer is visible |
| `element` | Property | Holds the DOM reference |
| `toggleVisibility()` | Method | Flips open/close state |
| `updateCue()` | Method | Adds or removes `open` CSS class |
| `render()` | Method | Builds the HTML and attaches events |

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Classes)

---

## 👤 Author

**Assignment:** Interactive Q&A Webpage using OOP in JavaScript
