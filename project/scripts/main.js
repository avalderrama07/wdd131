const books = [
    {
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        genre: "Fantasy",
        image: "images/harry-potter-1.webp",
        description: "A young wizard discovers his magical heritage on his eleventh birthday and attends Hogwarts."
    },
    {
        title: "Murder on the Orient Express",
        author: "Agatha Christie",
        genre: "Mystery",
        image: "images/orient-express.jpg",
        description: "Detective Hercule Poirot investigates a murder aboard a snowbound luxury train."
    },
    {
        title: "Dune",
        author: "Frank Herbert",
        genre: "Sci-Fi",
        image: "images/dune.jpg",
        description: "Young Paul Atreides must navigate political intrigue and survival on the desert planet Arrakis."
    }
];

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const menuBtn = document.querySelector('#menu');
    navLinks.classList.toggle('open');
    menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
}

const menuButton = document.querySelector('#menu');
if (menuButton) {
    menuButton.addEventListener('click', toggleMenu);
}

const catalogGrid = document.querySelector('#catalog-grid');

function renderBooks(list) {
    if (!catalogGrid) return;

    catalogGrid.innerHTML = '';

    list.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.innerHTML = `
            <img src="${book.image}" alt="${book.title} book cover" loading="lazy" width="200" height="300">
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Genre:</strong> ${book.genre}</p>
            <p>${book.description}</p>
        `;
        catalogGrid.appendChild(bookCard);
    });
}

if (catalogGrid) {
    renderBooks(books);

    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });

    document.querySelector('#filter-all').addEventListener('click', () => renderBooks(books));
    document.querySelector('#filter-fantasy').addEventListener('click', () => renderBooks(books.filter(book => book.genre === 'Fantasy')));
    document.querySelector('#filter-mystery').addEventListener('click', () => renderBooks(books.filter(book => book.genre === 'Mystery')));
    document.querySelector('#filter-scifi').addEventListener('click', () => renderBooks(books.filter(book => book.genre === 'Sci-Fi')));
}

const form = document.querySelector('#recommend-form');
const feedback = document.querySelector('#form-feedback');

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.querySelector('#readerName').value;
        const title = document.querySelector('#bookTitle').value;

        let count = Number(localStorage.getItem('recCount')) || 0;
        count++;
        localStorage.setItem('recCount', count);

        feedback.innerHTML = `
            <h3>Thank you, ${name}!</h3>
            <p>Your recommendation for <strong>${title}</strong> was saved.</p>
            <p>Total recommendations submitted: <strong>${count}</strong></p>
        `;
        feedback.classList.remove('hidden');
        form.reset();
    });
}

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;