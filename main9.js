const bookForm = document.getElementById("bookForm");
const bookTable = document.getElementById("bookTable");
const searchInput = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const filterPrice = document.getElementById("filterPrice");
const cartCount = document.getElementById("cartCount");

let books = JSON.parse(localStorage.getItem("books")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderBooks() {
  let filtered = books;

  // Search filter
  const keyword = searchInput.value.toLowerCase();
  if (keyword) {
    filtered = filtered.filter(
      (b) =>
        b.title.toLowerCase().includes(keyword) ||
        b.author.toLowerCase().includes(keyword)
    );
  }

  // Category filter
  if (filterCategory.value !== "All") {
    filtered = filtered.filter((b) => b.category === filterCategory.value);
  }

  // Price filter
  if (filterPrice.value === "low")
    filtered = filtered.filter((b) => b.price < 500);
  else if (filterPrice.value === "medium")
    filtered = filtered.filter((b) => b.price >= 500 && b.price <= 1000);
  else if (filterPrice.value === "high")
    filtered = filtered.filter((b) => b.price > 1000);

  bookTable.innerHTML = "";
  filtered.forEach((book, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
          <td>${book.title}</td>
          <td>${book.author}</td>
          <td>${book.price}</td>
          <td>${book.category}</td>
          <td><button onclick="addToCart(${index})">Add to Cart 🛒</button></td>
        `;
    bookTable.appendChild(row);
  });
  localStorage.setItem("books", JSON.stringify(books));
  updateCartCount();
}

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const category = document.getElementById("category").value;

  if (!title || !author || !price) return alert("Please fill all fields!");

  books.push({ title, author, price, category });
  bookForm.reset();
  renderBooks();
});

function addToCart(index) {
  const book = books[index];
  cart.push(book);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`Added "${book.title}" to cart.`);
}

function updateCartCount() {
  cartCount.textContent = cart.length;
}

searchInput.addEventListener("input", renderBooks);
filterCategory.addEventListener("change", renderBooks);
filterPrice.addEventListener("change", renderBooks);

renderBooks();
