const subjects = ['Mathematics', 'Science', 'English'];
const students = [];

const studentList = document.getElementById('studentList');
const resultCard = document.getElementById('resultCard');
const studentCount = document.getElementById('studentCount');
const passRate = document.getElementById('passRate');
const averageScore = document.getElementById('averageScore');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const quickAddBtn = document.getElementById('quickAddBtn');
const studentModal = document.getElementById('studentModal');
const studentForm = document.getElementById('studentForm');

function calculateResult(name, marks) {
  const total = marks.reduce((sum, mark) => sum + Number(mark), 0);
  const percentage = (total / 300) * 100;

  let grade = 'F';
  if (percentage >= 80) {
    grade = 'A+';
  } else if (percentage >= 70) {
    grade = 'A';
  } else if (percentage >= 60) {
    grade = 'B';
  } else if (percentage >= 50) {
    grade = 'C';
  }

  const status = percentage >= 50 && marks.every((mark) => mark >= 40) ? 'Pass' : 'Fail';

  return {
    name,
    marks,
    total,
    percentage,
    grade,
    status,
  };
}

function renderSummary() {
  studentCount.textContent = students.length;

  if (!students.length) {
    passRate.textContent = '0%';
    averageScore.textContent = '0%';
    return;
  }

  const passedStudents = students.filter((student) => student.status === 'Pass').length;
  const average = students.reduce((sum, student) => sum + student.percentage, 0) / students.length;

  passRate.textContent = `${Math.round((passedStudents / students.length) * 100)}%`;
  averageScore.textContent = `${average.toFixed(1)}%`;
}

function renderStudentList() {
  studentList.innerHTML = '';

  if (!students.length) {
    studentList.innerHTML = '<p class="empty-state">No students added yet.</p>';
    return;
  }

  students.forEach((student, index) => {
    const item = document.createElement('button');
    item.className = 'student-item';
    if (index === 0) {
      item.classList.add('active');
    }

    item.innerHTML = `
      <strong>${student.name}</strong>
      <div class="student-meta">
        <span>${student.total}/300</span>
        <span>${student.percentage.toFixed(1)}%</span>
      </div>
    `;

    item.addEventListener('click', () => {
      renderResultCard(student);
      Array.from(studentList.children).forEach((child) => child.classList.remove('active'));
      item.classList.add('active');
    });

    studentList.appendChild(item);
  });
}

function renderResultCard(student) {
  if (!student) {
    resultCard.innerHTML = '<p>No student selected yet. Add a student to view a result card.</p>';
    return;
  }

  const subjectRows = [];
  for (let i = 0; i < subjects.length; i += 1) {
    subjectRows.push(`
      <tr>
        <td>${subjects[i]}</td>
        <td>${student.marks[i]}/100</td>
      </tr>
    `);
  }

  resultCard.innerHTML = `
    <div class="result-head">
      <h3>${student.name}</h3>
      <span class="badge ${student.status.toLowerCase()}">${student.status}</span>
    </div>
    <table class="result-table">
      <thead>
        <tr>
          <th>Subject</th>
          <th>Marks</th>
        </tr>
      </thead>
      <tbody>${subjectRows.join('')}</tbody>
    </table>
    <div class="result-summary">
      <div><strong>Total Marks:</strong> ${student.total}/300</div>
      <div><strong>Percentage:</strong> ${student.percentage.toFixed(1)}%</div>
      <div><strong>Grade:</strong> ${student.grade}</div>
      <div><strong>Pass / Fail:</strong> ${student.status}</div>
    </div>
  `;
}

function openModal() {
  studentModal.classList.remove('hidden');
  studentModal.setAttribute('aria-hidden', 'false');
  document.getElementById('studentName').focus();
}

function closeModal() {
  studentModal.classList.add('hidden');
  studentModal.setAttribute('aria-hidden', 'true');
  studentForm.reset();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('studentName').value.trim();
  const marks = [
    document.getElementById('maths').value,
    document.getElementById('science').value,
    document.getElementById('english').value,
  ];

  if (!name) {
    alert('Please enter a student name.');
    return;
  }

  const numericMarks = marks.map((mark) => Number(mark));
  const isValid = numericMarks.every((mark) => !Number.isNaN(mark) && mark >= 0 && mark <= 100);

  if (!isValid) {
    alert('Please enter valid marks between 0 and 100 for each subject.');
    return;
  }

  const result = calculateResult(name, numericMarks);
  students.unshift(result);
  renderSummary();
  renderStudentList();
  renderResultCard(result);
  closeModal();
}

function handleQuickAdd() {
  const name = prompt('Enter student name:');
  if (!name) {
    return;
  }

  const marks = [];
  for (let i = 0; i < subjects.length; i += 1) {
    const rawValue = prompt(`Enter ${subjects[i]} marks (0-100):`);
    const numericValue = Number(rawValue);

    if (Number.isNaN(numericValue) || numericValue < 0 || numericValue > 100) {
      alert(`Please enter a valid mark for ${subjects[i]}.`);
      return;
    }

    marks.push(numericValue);
  }

  const result = calculateResult(name.trim(), marks);
  students.unshift(result);
  renderSummary();
  renderStudentList();
  renderResultCard(result);
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);
quickAddBtn.addEventListener('click', handleQuickAdd);
studentForm.addEventListener('submit', handleFormSubmit);
studentModal.addEventListener('click', (event) => {
  if (event.target === studentModal) {
    closeModal();
  }
});

renderSummary();
renderStudentList();
renderResultCard(null);
