const tbody = document.getElementById("books-body");

async function loadBooks() {
    const books = await store.getAll();
    tbody.innerHTML = "";

    if (books.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No books yet. Add some!</td></tr>`;
        return;
    }

    books.forEach(book => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="fw-medium">${book.title}</td>
            <td>${book.author}</td>
            <td><span class="badge bg-primary">${book.genre}</span></td>
            <td>${book.year}</td>
            <td>${book.isbn || '-'}</td>
            <td class="text-end">
                <a href="edit-book.html?id=${book.id}" class="btn btn-sm btn-outline-primary me-1">
                    <i class="bi bi-pencil"></i>
                </a>
                <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${book.id}">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Delete handler
tbody.addEventListener("click", async (e) => {
    const btn = e.target.closest(".delete-btn");
    if (!btn) return;

    if (confirm("Are you sure you want to delete this book?")) {
        const id = parseInt(btn.dataset.id);
        const success = await store.delete(id);
        if (success) {
            loadBooks();
        }
    }
});

// Load books when page loads
document.addEventListener("DOMContentLoaded", loadBooks);