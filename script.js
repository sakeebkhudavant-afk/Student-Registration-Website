let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students
function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {

        list.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.mobile}</td>
                <td>${student.course}</td>
                <td>
                    <button class="edit" onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button class="delete" onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });
}

// Add or Update Student
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let course = document.getElementById("course").value;

    let editIndex = document.getElementById("editIndex").value;

    let student = {
        name: name,
        email: email,
        mobile: mobile,
        course: course
    };

    if (editIndex === "") {

        students.push(student);

        document.getElementById("message").innerHTML =
            "Student Added Successfully!";

    } else {

        students[Number(editIndex)] = student;

        document.getElementById("message").innerHTML =
            "Student Updated Successfully!";

    }

    saveData();
    displayStudents();

    this.reset();

    document.getElementById("editIndex").value = "";
    document.getElementById("submitBtn").innerText = "Add Student";

});

// Edit Student
function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("mobile").value = student.mobile;
    document.getElementById("course").value = student.course;

    document.getElementById("editIndex").value = index;

    document.getElementById("submitBtn").innerText = "Update Student";

}

// Delete Student
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete?")) {

        students.splice(index, 1);

        saveData();
        displayStudents();

        document.getElementById("message").innerHTML =
            "Student Deleted Successfully!";

    }

}

// Save data in browser
function saveData() {

    localStorage.setItem("students", JSON.stringify(students));

}

// Display saved students when page opens
displayStudents();






