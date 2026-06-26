// =====================
// GLOBAL VARIABLES
// =====================
const addBooksection = document.querySelector('.add-book-section');
const toggleFormBtn = document.getElementById('toggleFormBtn');

const typeSelect = document.getElementById('type');
const ebookDetails = document.getElementById('ebook-details');

const bookForm = document.getElementById('book-form');
const bookList = document.getElementById('book-list');

let books = [];

// =====================
// FEATURE 1: Toggle Form
// =====================
toggleFormBtn.addEventListener('click', () => {
  if (addBooksection.style.display === 'none') {
    addBooksection.style.display = 'block';
    toggleFormBtn.textContent = 'Hide Form';
  } else {
    addBooksection.style.display = 'none';
    toggleFormBtn.textContent = 'Add New Book';
  }
});

// =====================
// FEATURE 2: Show Ebook Fields
// =====================
typeSelect.addEventListener('change', () => {
  if (typeSelect.value === 'E-Book') {
    ebookDetails.style.display = 'block';
  } else {
    ebookDetails.style.display = 'none';
  }
});

// =====================
// FEATURE 3 + 4: BOOK CLASS
// =====================
class Book {
  constructor(title, author) {
    this.id = Date.now();
    this.title = title;
    this.author = author;
    this.type = 'physical';
    this.available = true;
    this.borrower = null;
  }

  borrow(name) {
    this.available = false;
    this.borrower = name;
  }

  markReturn() {
    this.available = true;
    this.borrower = null;
  }

  getHTML() {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.dataset.id = this.id;

    const status = this.available
      ? 'Available'
      : `Borrowed by ${this.borrower}`;

    const actionBtn = this.available
      ? `<button class="btn btn-borrow">Borrow</button>`
      : `<button class="btn btn-return">Return</button>`;

    card.innerHTML = `
      <h3 class="book-title">${this.title}</h3>
      <div class="book-meta">Author: ${this.author}</div>
      <div class="book-meta">${status}</div>
      <div class="book-actions">
        ${actionBtn}
        <button class="btn btn-remove">Remove</button>
      </div>
    `;

    return card;
  }
}

// =====================
// FEATURE 9: EBOOK CLASS
// =====================
class Ebook extends Book {
  constructor(title, author, fileSize) {
    super(title, author);
    this.type = 'ebook';
    this.fileSize = fileSize;
  }

  borrow(name) {
    this.borrower = name; // optional
  }

  markReturn() {
    this.borrower = null;
  }

  getHTML() {
    const card = document.createElement('div');
    card.className = 'book-card ebook';
    card.dataset.id = this.id;

    const status = this.borrower
      ? `Downloaded by ${this.borrower}`
      : 'Available';

    const actionBtn = this.borrower
      ? `<button class="btn btn-return">Return</button>`
      : `<button class="btn btn-download">Download</button>`;

    card.innerHTML = `
      <h3>${this.title}</h3>
      <div>Author: ${this.author}</div>
      <div>File Size: ${this.fileSize}</div>
      <div>${status}</div>
      <div>
        ${actionBtn}
        <button class="btn btn-remove">Remove</button>
      </div>
    `;

    return card;
  }
}

// =====================
// FEATURE 5: DISPLAY BOOKS
// =====================
function displayBooks() {
  bookList.innerHTML = '';

  if (books.length === 0) {
    bookList.innerHTML = '<p>No Books Found</p>';
    return;
  }

  books.forEach(book => {
    const card = book.getHTML();
    bookList.appendChild(card);
  });

  attachEvents();
}

// =====================
// FEATURE 6 + 7 EVENTS
// =====================
function attachEvents() {
  document.querySelectorAll('.btn-borrow').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.target.closest('.book-card').dataset.id);
      const name = prompt('Enter your name');
      if (name) borrowBooks(id, name);
    });
  });

  document.querySelectorAll('.btn-return').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.target.closest('.book-card').dataset.id);
      returnBooks(id);
    });
  });

  document.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', e => {
      if (confirm('Remove this book?')) {
        const id = Number(e.target.closest('.book-card').dataset.id);
        removeBooks(id);
      }
    });
  });
}

// =====================
// LOGIC FUNCTIONS
// =====================
function borrowBooks(id, name) {
  const book = books.find(b => b.id === id);
  book.borrow(name);
  saveBooks();
  displayBooks();
}

function returnBooks(id) {
  const book = books.find(b => b.id === id);
  book.markReturn();
  saveBooks();
  displayBooks();
}

function removeBooks(id) {
  books = books.filter(b => b.id !== id);
  saveBooks();
  displayBooks();
}

// =====================
// FEATURE 3 + 9: FORM SUBMIT
// =====================
bookForm.addEventListener('submit', e => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const type = typeSelect.value;

  let newBook;

  if (type === 'E-Book') {
    const fileSize = document.getElementById('fileSize').value;
    newBook = new Ebook(title, author, fileSize);
  } else {
    newBook = new Book(title, author);
  }

  books.push(newBook);

  saveBooks();
  displayBooks();

  bookForm.reset();
});

// =====================
// FEATURE 8: LOCAL STORAGE
// =====================
function saveBooks() {
  localStorage.setItem('booksArray', JSON.stringify(books));
}

function loadBooks() {
  const data = localStorage.getItem('booksArray');

  if (data) {
    const bookObjects = JSON.parse(data);

    books = bookObjects.map(obj => {
      let book;

      if (obj.type === 'ebook') {
        book = new Ebook(obj.title, obj.author, obj.fileSize);
      } else {
        book = new Book(obj.title, obj.author);
      }

      book.id = obj.id;
      book.available = obj.available;
      book.borrower = obj.borrower;

      return book;
    });
  }

  displayBooks();
}

// =====================
// INIT
// =====================
document.addEventListener('DOMContentLoaded', loadBooks);