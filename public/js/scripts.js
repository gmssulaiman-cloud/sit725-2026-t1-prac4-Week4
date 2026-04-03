// Fetch books from server
const fetchBooks = () => {
  $.get('/api/books', (response) => {
    if (response.statusCode === 200) {
      displayBooks(response.data);
    } else {
      console.error('Failed to fetch books');
    }
  });
};

// Your display function (adapt to your HTML, e.g., cards)
const displayBooks = (books) => {
  const container = $('#books-container'); // Your container ID
  container.empty();
  books.forEach(book => {
    const card = `
      <div class="col s12 m6 l4">
        <div class="card">
          <div class="card-image">
            <img src="${book.coverImage}">
          </div>
          <div class="card-content">
            <span class="card-title">${book.title}</span>
            <p>Author: ${book.author} | Genre: ${book.genre} | Rating: ${book.rating}</p>
            <p>${book.summary}</p>
          </div>
        </div>
      </div>
    `;
    container.append(card);
  });
  $('.materialboxed').materialbox(); // Re-init Materialize
};

// Load on ready
$(document).ready(function() {
  fetchBooks();
  // Your other init code
});