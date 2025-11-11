const form = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("search");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

function renderTable(data = students) {
  studentTable.innerHTML = "";
  data.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.class}</td>
          <td>${student.grade}</td>
          <td class="actions">
            <button onclick="editStudent(${index})">✏️ Edit</button>
            <button class="delete" onclick="deleteStudent(${index})">🗑️ Delete</button>
          </td>
        `;
    studentTable.appendChild(row);
  });
  localStorage.setItem("students", JSON.stringify(students));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const cls = document.getElementById("class").value.trim();
  const grade = document.getElementById("grade").value.trim();

  if (!name || !age || !cls || !grade) return alert("Please fill all fields.");

  const student = { name, age, class: cls, grade };

  if (editIndex === null) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = null;
  }

  form.reset();
  renderTable();
});

function editStudent(index) {
  const s = students[index];
  document.getElementById("name").value = s.name;
  document.getElementById("age").value = s.age;
  document.getElementById("class").value = s.class;
  document.getElementById("grade").value = s.grade;
  editIndex = index;
}

function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    renderTable();
  }
}

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(keyword)
  );
  renderTable(filtered);
});

// Initial render
renderTable();
