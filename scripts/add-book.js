document.getElementById("book-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const book = {
        title: document.getElementById("title").value.trim(),
        author: document.getElementById("author").value.trim(),
        genre: document.getElementById("genre").value,
        year: parseInt(document.getElementById("year").value),
        isbn: document.getElementById("isbn").value.trim() || null
    };

    const result = await store.add(book);
    if (result) {
        alert("Book added successfully!");
        window.location.href = "index.html";
    } else {
        alert("Failed to add book.");
    }
});