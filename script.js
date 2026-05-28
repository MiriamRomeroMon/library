const myLibrary = [];

//---CONSTRUCTOR---
function Book (title, author, pages, read){
    if(!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
};

//---TOGGLE READ---
Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

//---ADD BOOK---
function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    renderLibrary();
};

//---RENDER ALL BOOKS---
function renderLibrary () {
    const books = document.querySelector(".books");
    books.innerHTML= "";

    myLibrary.forEach(book => {
        const divBook = document.createElement("div");
        divBook.classList.add("divBook");

        divBook.innerHTML=`
        <div class="title">Title: ${book.title}</div>
        <div class="author">Author: ${book.author}</div>
        <div class="pages">Pages: ${book.pages ?? "-"}</div>
        <div class="read">Read: ${book.read ? "Yes" : "No"}
            <button class="btn-toggle-read" data-id="${book.id}">
                ${book.read ? "Mark unread" : "Mark as read"}
            </button>
        </div>
       <div class="id">id: ${book.id}</div>
       <button class="delete" data-id="${book.id}">Delete</button>
        `;

        books.appendChild(divBook);
    })
};

//---OPEN-CLOSE MODAL---
const addBook = document.querySelector(".addBook");
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector(".form")
const closeBtn =document.querySelector(".close");


addBook.addEventListener("click", () =>{
    form.reset();
    dialog.showModal();
}
);

closeBtn.addEventListener("click", () => dialog.close())

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const readY = document.querySelector("#yes");
    const readN = document.querySelector("#no").checked;

    addBookToLibrary(title, author, pages, readN);

    dialog.close();
});

//---DELETE BUTTONS AND TOGGLE READ---
const books = document.querySelector(".books");

books.addEventListener("click", (e) => {
    if(e.target.classList.contains("delete")) {
        const id = e.target.dataset.id;
        const deleteBook = myLibrary.findIndex(book => book.id === id);
        myLibrary.splice(deleteBook, 1);
    }

    renderLibrary();

    if(e.target.classList.contains("btn-toggle-read")) {
        const id = e.target.dataset.id;
        const toggleBook = myLibrary.find(book => book.id === id);
        toggleBook.toggleRead();
    }

    renderLibrary();
});







//-----------------EXAMPLE BOOKS-----------------------
addBookToLibrary("1984", "George Orwell", 328, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);

renderLibrary();

