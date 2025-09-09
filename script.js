// 1. Memilih elemen HTML
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-body");

// Cek apakah ada data di localStorage, jika tidak, mulai dengan array kosong
let todos = JSON.parse(localStorage.getItem("todos")) || [];
// Fungsi untuk menyimpan data ke localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// 3. Fungsi untuk menampilkan (render) semua todo
function renderTodos() {
  // Kosongkan dulu list-nya agar tidak ada duplikat
  todoList.innerHTML = "";

  // Loop setiap item di array 'todos'
  todos.forEach((todo, index) => {
    // Buat elemen <li> baru untuk setiap todo
    const tr = document.createElement("tr");
    // Isi konten HTML untuk item todo
    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${todo.nama}</td>
            <td>${todo.asal}</td>
            <td>${todo.umur}</td>
            <td>
                <button class="edit-btn" data-id="${todo.id}">Edit</button>
                <button class="delete-btn" data-id="${todo.id}">Hapus</button>
            </td>
        `;

    // Tambahkan elemen <li> yang sudah jadi ke dalam <ul>
    todoList.appendChild(tr);
  });
}

// Panggil fungsi renderTodos agar daftar tugas langsung tampil saat halaman dimuat
renderTodos();

// Event listener untuk tombol 'Tambah'
addBtn.addEventListener("click", function () {
  window.location.href = "add.html";
});

// Event listener untuk tombol di dalam list (Edit & Hapus)
todoList.addEventListener("click", function (event) {
  const target = event.target; // Element yang di-klik

  // --- LOGIKA HAPUS (DELETE) ---
  if (target.classList.contains("delete-btn")) {
    // Ambil ID dari atribut data-id
    const idToDelete = parseInt(target.getAttribute("data-id"));

    // Buat array baru yang isinya semua todo KECUALI yang ID-nya mau dihapus
    todos = todos.filter((todo) => todo.id !== idToDelete);
    saveTodos();
    // Tampilkan ulang daftar tugas
    renderTodos();
  }

  // --- LOGIKA EDIT (UPDATE) ---
  if (target.classList.contains("edit-btn")) {
    const idToEdit = target.getAttribute("data-id");
    window.location.href = `edit.html?id=${idToEdit}`;
  }
});
