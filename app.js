const API = "https://northwind.vercel.app/api/categories";
const wrap = document.getElementById("cardContainer");


async function getData() {
    try {
        const res = await fetch(API);
        const list = await res.json();
        list.forEach(item => addCard(item));
    } catch (err) {
        console.log("Xəta:", err);
    }
}

function addCard(item) {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-3";
    col.id = "c-" + item.id;

    col.innerHTML = `
        <div class="card h-100">
            <div class="card-body">
                <h5>${item.name}</h5>
                <p>${item.description}</p>
                <button class="btn btn-sm btn-danger me-2" onclick="removeCat(${item.id})">Sil</button>
                <a class="btn btn-sm btn-secondary" href="detail.html?id=${item.id}">Detail</a>
            </div>
        </div>
    `;

    wrap.appendChild(col);
}

async function removeCat(id) {
    if (!confirm("Silmək istəyirsən?")) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });

    const el = document.getElementById("c-" + id);
    if (el) el.remove();
}

document.getElementById("addForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value.trim(),
        description: document.getElementById("description").value.trim()
    };

    const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const added = await res.json();
    addCard(added);

    e.target.reset();
});

getData();
