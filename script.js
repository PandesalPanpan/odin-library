const myLibrary = [

];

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
        `
        tbody.appendChild(row);
    })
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

    addBookToLibrary(
        formData.get('name'), 
        formData.get('author'),
        parseInt(formData.get('pages')),
        formData.get('read') === 'on' ? true : false,
    );

    displayBooks();

    document.querySelector('dialog').close();

    form.reset();
})


displayBooks();