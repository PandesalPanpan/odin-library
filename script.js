const myLibrary = [];

class Book {

  constructor(name, author, pages, read) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  info() {
    return `${name} by ${author}, ${pages} pages, ${read ? 'has been read' : 'not yet read'}`;
  }
}


function addBookToLibrary(bookName, author, pages, read) {
  // take params, create a book then store it in the array
  let newBook = new Book(bookName, author, pages, read)
  myLibrary.push(newBook);
  return myLibrary;
}

addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 295, false);
addBookToLibrary('Jollibee', 'Izabelle Mendoza', 602, true);
addBookToLibrary('Lorem Ipsum', 'Peter Pan', 643, false);
addBookToLibrary('Tower of Babel', 'Ben Simmons', 644, true);
addBookToLibrary('The Tall', 'Kawhi Leonard', 342, false);

// Function to display the table
function displayBooks() {
  const tbody = document.querySelector('tbody');

  tbody.innerHTML = ``;

  myLibrary.forEach(book => {
    const row = document.createElement('tr');
    row.setAttribute('data-book-id', book.id)
    row.innerHTML = `
        <td>${book.name}</td>
        <td>${book.author}</td>
        <td>${book.pages}</td>
        <td>${book.read ? '✅' : '❌'}</td>
        <td>
          <button type="button" class="btn read-btn">
          Read
          </button>
          <button type="button" class="btn delete-btn">
          Delete
          </button>
        </td>
        `
    tbody.appendChild(row);
  })
}

// Delete handling Single delegation
document.addEventListener('click', function (event) {
  if (event.target.classList.contains('delete-btn')) {
    const row = event.target.closest('tr');
    const bookId = row.getAttribute('data-book-id');

    deleteBook(bookId);
  }

  else if (event.target.classList.contains('read-btn')) {
    const row = event.target.closest('tr');
    const bookId = row.getAttribute('data-book-id');

    readBook(bookId);
  }
})

function readBook(bookId) {
  const index = myLibrary.findIndex(book => book.id === bookId);
  if (index === -1) {
    throw Error('Book does not exist');
  }

  myLibrary[index].read = !myLibrary[index].read;
  displayBooks();
}

function deleteBook(bookId) {
  // Check if book id is in library and gets its index
  const index = myLibrary.findIndex(book => book.id === bookId);
  if (index === -1) {
    throw Error(`Book does not exist`);
  }

  myLibrary.splice(index, 1);
  displayBooks();


}


// Dialog Modal in Creating new book UI
const dialog = document.querySelector('dialog');
const showBtn = document.querySelector('.add-book-btn');
const closeBtn = document.querySelector('.close-btn');

showBtn.addEventListener('click', () => {
  dialog.showModal();
});

closeBtn.addEventListener('click', () => {
  dialog.close();
})

// Form Handling
const form = document.querySelector('#create-book-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);

  const name = formData.get('name')
  const author = formData.get('author');
  const pages = parseInt(formData.get('pages'));
  const read = formData.get('read') === 'on' ? true : false;
  const isValid = BookValidation.checkBookName(name) && BookValidation.checkAuthor(author) && BookValidation.checkPages(pages);

  if (!isValid) {
    alert("You have an invalid information. Please review your inputs");
    return;
  }

  addBookToLibrary(name, author, pages, read);

  displayBooks();

  document.querySelector('dialog').close();

  form.reset();
})


displayBooks();

class BookValidation {
  // Book name should be capitalized and is required
  static checkBookName = (name) => {
    if (!name) {
      return false;
    }
    const isCapitalized = BookValidation.checkCapitalized(name);
    return isCapitalized;
  }

  // Author should be capitalized and is required
  static checkAuthor = (name) => {
    if (!name) {
      return false;
    }
    const isCapitalized = BookValidation.checkCapitalized(name);
    return isCapitalized;
  }

  // Pages should be positive integers and is required
  static checkPages = (pages) => {
    if (!pages) {
      return false;
    }

    const pagesNumber = Number(pages);
    const isNumber = !isNaN(pagesNumber);

    return isNumber && pagesNumber > 0;
  }

  // Helper Methods
  static checkCapitalized = (str) => {
    if (!str || str.length === 0) return false;
    return str[0] === str[0].toUpperCase();
  }

}

// Seperation of Concerns, one is validating, one is displaying the error
class DisplayError {
  static setErrorMessage = (message, HTMLErrorElement) => {
    if (
      !HTMLErrorElement instanceof HTMLSpanElement &&
      !HTMLErrorElement.classList.contains('error')
    ) throw Error('HTMLErrorElement must refer to a span with a class of .error')

    HTMLErrorElement.textContent = message;
  }
}

window.onload = () => {
  // Book Name
  document.querySelector('#create-book-form #name').oninput = (event) => {
    const isValidBookName = BookValidation.checkBookName(event.target.value);
    const errorSpan = document.querySelector('#create-book-form #name + span');
    if (!isValidBookName) {
      DisplayError.setErrorMessage(
        'Book Title should be capitalized and not empty',
        errorSpan
      )
    } else {
      errorSpan.textContent = '';
    }
  };

  // Author
  document.querySelector('#create-book-form #author').oninput = (event) => {
    const isValidAuthor = BookValidation.checkAuthor(event.target.value);
    const errorSpan = document.querySelector('#create-book-form #author + span');
    if (!isValidAuthor) {
      DisplayError.setErrorMessage(
        'Author should be capitalized and not empty',
        errorSpan
      )
    } else {
      errorSpan.textContent = '';
    }
  };
  document.querySelector('#create-book-form #pages').oninput = (event) => {
    const isValidPages = BookValidation.checkPages(event.target.value);
    const errorSpan = document.querySelector('#create-book-form #pages + span');
    if (!isValidPages) {
      DisplayError.setErrorMessage(
        'Pages should be a number and greater than 0',
        errorSpan
      )
    } else {
      errorSpan.textContent = '';
    }
  };

}