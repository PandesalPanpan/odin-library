const myLibrary = [];

function Book(name, author, pages, read) {
  // the constructor...
  if (!new.target) {
    throw Error("You must use 'new' keyword when using constructor function");
  }

  this.id = crypto.randomUUID();
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.read = read;

  this.info = function() {
    return `${name} by ${author}, ${pages} pages, ${read ? 'has been read' : 'not yet read'}`;
  }

}

let book1 = new Book('The Hobbit', 'J.R.R. Tolkien', 295, false);
console.log(book1.info());

function addBookToLibrary(bookName, author, pages, read) {
  // take params, create a book then store it in the array
  let newBook = new Book(bookName, author, pages, read)
  myLibrary.push(newBook);
  return myLibrary;
}

// Function to display the table
function displayBooks() {
    const tbody = document.querySelector('tbody');

    const row = document.createElement('tr');
    row.innerHTML = `
    <td>Test Name</td>
    <td>Test Author</td>
    <td>Test Page</td>
    <td>Test Read</td>
    `
    tbody.appendChild(row);
}
