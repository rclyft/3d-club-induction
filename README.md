# Notes App

A lightweight browser-based notes application built with HTML, CSS, and vanilla JavaScript. Notes are stored in the browser using Local Storage, so they remain available after a page refresh.

## Features

- Add notes from the input field.
- Delete individual notes.
- Restore saved notes when the page is reopened.
- Store notes locally without requiring a backend or account.

## Built With

- HTML
- CSS
- JavaScript
- Browser Local Storage

## Getting Started

No installation or build tools are required.

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.
4. Enter a note and select **Add**.

## Project Structure

```text
3d-club-induction/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How It Works

The application loads previously saved notes from Local Storage when the page opens. Adding or deleting a note updates the saved array and re-renders the list.

## Current Scope

This is a small front-end project. It does not use a server, database, user accounts, or cloud synchronization.

## Author

Ratna Chand
