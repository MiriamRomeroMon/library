# 📚 Library App

A simple browser-based library app that lets you keep track of the books you own and whether you've read them.

Built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum.

## Features

- Add books with title, author, number of pages and read status
- View all books displayed as cards
- Mark a book as read or unread
- Delete books from the library

## Technologies Used

- HTML
- CSS (CSS Grid, Flexbox)
- Vanilla JavaScript (constructors, prototypes, DOM manipulation)

## Concepts Practiced

- Object constructors and `new.target`
- Prototype methods (`Book.prototype.toggleRead`)
- Unique IDs with `crypto.randomUUID()`
- Dynamic DOM rendering separated from data logic
- The `<dialog>` HTML element for modals
- `event.preventDefault()` on form submission
- Event delegation for dynamically created elements
- Data attributes (`data-id`) to link DOM elements to objects

## How to Use

1. Clone or download the repository
2. Open `index.html` in your browser
3. Click **Add New Book** to add a book
4. Use the buttons on each card to mark as read/unread or delete

## Screenshot

![Library App](./screenshot.png)