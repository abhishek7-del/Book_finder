let startIndex = 0;
let currentQuery = "";

function searchBooks() {
    currentQuery = document.getElementById("searchInput").value;
    if (!currentQuery) return alert("Enter a search term");

    startIndex = 0;
    fetchBooks();
}

async function fetchBooks() {
    const url = `https://www.googleapis.com/books/v1/volumes?q=${currentQuery}&startIndex=${startIndex}&maxResults=12`;

    const res = await fetch(url);
    const data = await res.json();

    displayBooks(data.items || []);
}

function displayBooks(books) {
    const container = document.getElementById("booksContainer");
    container.innerHTML = "";

    books.forEach(book => {
        const info = book.volumeInfo;

        container.innerHTML += `
            <div class="book">
                <img src="${info.imageLinks?.thumbnail || 'https://via.placeholder.com/150'}">
                <h3>${info.title}</h3>
                <p>${info.authors ? info.authors.join(", ") : "Unknown Author"}</p>
                <button onclick='saveFavorite(${JSON.stringify(book)})'>❤️ Save</button>
                <a href="${info.previewLink}" target="_blank">
                    <button>Preview</button>
                </a>
            </div>
        `;
    });
}

function nextPage() {
    startIndex += 12;
    fetchBooks();
}

function prevPage() {
    if (startIndex >= 12) {
        startIndex -= 12;
        fetchBooks();
    }
}

function saveFavorite(book) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.find(fav => fav.id === book.id)) {
        favorites.push(book);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        alert("Book saved!");
    } else {
        alert("Already in favorites!");
    }
}

function showFavorites() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    displayBooks(favorites);
}
