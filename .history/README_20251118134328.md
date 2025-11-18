📝 Notes App – React + Tailwind

A fast, modern, aesthetic Notes App built with React, Tailwind CSS, and a fully dynamic theme-palette system.
Supports tags, media attachments, activity logs, keyboard shortcuts, and beautiful UI themes inspired by different vibes.
🚀 Overview

This is a modern, aesthetic Notes App that supports:

✔ Dynamic theme palettes
✔ Fast note creation
✔ Tags + multi-tag filtering
✔ Activity log
✔ Media attachments
✔ Keyboard shortcuts
✔ Beautiful UI & animations

Everything runs fully client-side using React and Tailwind CSS.

✨ Features
🔖 Notes

Create notes with title, details, tags, and media

Image/video embedding (based on URL + type)

UUID-based unique IDs

Auto-logged timestamps

🎨 Theme Palettes

Custom theme engine with animated glows

Presets controlled through palettePresets.js

Palette persists using localStorage

🏷 Tag System

Add tags via comma-separated input

Multi-tag AND filtering

Highlight active filters

One-click "Clear Filters"

⚡ Keyboard Shortcuts

Ctrl/Cmd + K → focus title

Ctrl/Cmd + Enter → submit note

📝 Activity Log

Logs:

Note created

Note deleted
(Stores last 20 events)

📂 Folder Structure
src/
 ├── components/
 │    ├── TopBar.jsx
 │    ├── NoteForm.jsx
 │    └── NotesPanel.jsx
 │
 ├── constants/
 │    └── palettePresets.js
 │
 ├── App.jsx
 ├── index.css
 └── main.jsx

🛠 Tech Stack

React 18

Tailwind CSS

JavaScript (ES6+)

Crypto API (for UUIDs)

LocalStorage

🧩 Installation
git clone <your-repo-url>
cd notes-app

npm install
npm run dev


To create a production build:

npm run build

📸 Screenshots

Add screenshots or GIFs here:

<img src="/screenshots/app-preview.png" width="800" />

🚧 Roadmap (Future Enhancements)

 LocalStorage for saving notes

 Edit note feature

 Search bar

 Drag-and-drop reorder

 Export/Import notes

 Dark/Light toggle

 Animations on card mount

🤝 Contributing

Pull requests are welcome!
Open an issue anytime for ideas / bugs.

🧑‍💻 Author

Alok Kumar Kasyap
Full Stack Developer – React / Next.js / Node.js

Feel free to connect or reach out for collaboration!

📜 License

This project is licensed under the MIT License.