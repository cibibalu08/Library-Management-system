const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");

// Load saved books from localStorage
let books = JSON.parse(localStorage.getItem("books")) || [];

// Display existing books on load
window.onload = displayBooks;

// Add a new book
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const year = document.getElementById("year").value.trim();

  if (title && author && year) {
    const newBook = { id: Date.now(), title, author, year };
    books.push(newBook);
    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();
    bookForm.reset();
  }
});

// Display all books
function displayBooks() {
  bookList.innerHTML = "";

  books.forEach((book) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.year}</td>
      <td><button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button></td>
    `;

    bookList.appendChild(row);
  });
}

// Delete a book
function deleteBook(id) {
  books = books.filter((book) => book.id !== id);
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}
