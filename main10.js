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
  const aut
  <script>
    const employeeForm = document.getElementById('employeeForm');
    const employeeTable = document.getElementById('employeeTable');
    const filterDept = document.getElementById('filterDept');
    const filterStatus = document.getElementById('filterStatus');
    const sortOption = document.getElementById('sortOption');

    let employees = JSON.parse(localStorage.getItem('employees')) || [];

    function renderEmployees() {
      let filtered = [...employees];

      // Filter by department
      if (filterDept.value !== "All") filtered = filtered.filter(e => e.department === filterDept.value);

      // Filter by attendance status
      if (filterStatus.value === "Present") filtered = filtered.filter(e => e.attendance === "Present");
      else if (filterStatus.value === "Absent") filtered = filtered.filter(e => e.attendance === "Absent");

      // Sort
      if (sortOption.value === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));
      else if (sortOption.value === "attendance") filtered.sort((a,b) => (b.totalPresent || 0) - (a.totalPresent || 0));

      employeeTable.innerHTML = '';
      filtered.forEach((emp, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${emp.name}</td>
          <td>${emp.id}</td>
          <td>${emp.department}</td>
          <td>${emp.attendance || '-'}</td>
          <td>${emp.totalPresent || 0}</td>
          <td class="actions">
            <button class="present" onclick="markAttendance(${index}, 'Present')">Present</button>
            <button class="absent" onclick="markAttendance(${index}, 'Absent')">Absent</button>
            <button class="delete" onclick="deleteEmployee(${index})">Delete</button>
          </td>
        `;
        employeeTable.appendChild(tr);
      });

      localStorage.setItem('employees', JSON.stringify(employees));
    }

    employeeForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('empName').value.trim();
      const id = document.getElementById('empID').value.trim();
      const department = document.getElementById('empDept').value;

      if(!name || !id || !department) return alert("Please fill all fields!");

      employees.push({ name, id, department, totalPresent: 0 });
      employeeForm.reset();
      renderEmployees();
    });

    function markAttendance(index, status) {
      employees[index].attendance = status;
      if (status === "Present") {
        employees[index].totalPresent = (employees[index].totalPresent || 0) + 1;
      }
      renderEmployees();
    }

    function deleteEmployee(index) {
      if(confirm('Delete this employee?')) {
        employees.splice(index, 1);
        renderEmployees();
      }
    }

    filterDept.addEventListener('change', renderEmployees);
    filterStatus.addEventListener('change', renderEmployees);
    sortOption.addEventListener('change', renderEmployees);

    renderEmployees();
  </script>hor = document.getElementById("author").value.trim();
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
