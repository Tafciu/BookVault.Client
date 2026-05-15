const API_BASE = "/api/books";   // Relative path - works perfectly with wwwroot

const store = {
    async getAll() {
        const res = await fetch(API_BASE);
        return res.ok ? await res.json() : [];
    },

    async add(book) {
        const res = await fetch(API_BASE, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(book)
        });
        return res.ok ? await res.json() : null;
    },

    async update(id, book) {
        const res = await fetch(`${API_BASE}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(book)
        });
        return res.ok;
    },

    async delete(id) {
        const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
        return res.ok;
    }
};