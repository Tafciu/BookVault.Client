async function loadBook() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        window.location.href = "index.html";
        return;
    }

    const book = await store.getAll().then(books => books.find(b => b.id == id));
    if (!book) {
        alert("Book not found");
        window.location.href = "index.html";
        return;
    }

    document.getElementById("id").value = book.id;
    document.getElementById("title").value = book.title;
    document.getElementById("author").value = book.author;
    document.getElementById("genre").value = book.genre;
    document.getElementById("year").value = book.year;
    document.getElementById("isbn").value = book.isbn || "";
}

document.getElementById("book-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = parseInt(document.getElementById("id").value);
    const book = {
        title: document.getElementById("title").value.trim(),
        author: document.getElementById("author").value.trim(),
        genre: document.getElementById("genre").value,
        year: parseInt(document.getElementById("year").value),
        isbn: document.getElementById("isbn").value.trim() || null
    };

    const success = await store.update(id, book);
    if (success) {
        alert("Book updated successfully!");
        window.location.href = "index.html";
    } else {
        alert("Failed to update book.");
    }
});

// Load book data on page load
document.addEventListener("DOMContentLoaded", loadBook);