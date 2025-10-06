const form = document.querySelector(".studentForm");
const studentCards = document.querySelector(".cardsContainer");
const searchInput = document.querySelector(".searchBox");

const students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents(list) {
    studentCards.innerHTML = "";

    if (list.length === 0) {
        studentCards.innerHTML = "چیزی یافت نشد";
        return;
    }

    list.forEach(student => {
        const card = document.createElement("div");
        card.className = "box";

        card.innerHTML = `
            <div><strong>نام کامل:</strong> ${student.fullName}</div>
            <div><strong>سن:</strong> ${student.age}</div>
            <div><strong>نام پدر:</strong> ${student.fatherName}</div>
            <button onclick="deleteStudent('${student.id}')">حذف</button>
        `;

        studentCards.appendChild(card);
    });
}

displayStudents(students);

form.addEventListener("submit", event => {
    event.preventDefault();

    const newStudent = {
        id: generateUniqueId(),
        fullName: form.fullName.value.trim(),
        age: form.age.value.trim(),
        fatherName: form.fatherName.value.trim(),
    };

    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students));

    addStudentCard(newStudent);
    form.reset();
});
function addStudentCard(student) {
    if (studentCards.innerHTML === "چیزی یافت نشد") {
        studentCards.innerHTML = "";
    }

    const card = document.createElement("div");
    card.className = "box";

    card.innerHTML = `
        <div><strong>نام کامل:</strong> ${student.fullName}</div>
        <div><strong>سن:</strong> ${student.age}</div>
        <div><strong>نام پدر:</strong> ${student.fatherName}</div>
        <button onclick="deleteStudent('${student.id}')">حذف</button>
    `;

    studentCards.appendChild(card);
}
searchInput.addEventListener("input", event => {
    const keyword = event.target.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.fullName.toLowerCase().includes(keyword)
    );

    displayStudents(filteredStudents);
});

function deleteStudent(id) {
    const index = students.findIndex(student => student.id === id);
    if (index !== -1) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents(students);
    }
}

function generateUniqueId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}
