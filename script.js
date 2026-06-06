let students =
JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

function addStudent(){

    let name =
    document.getElementById("name").value;

    let roll =
    document.getElementById("roll").value;

    let course =
    document.getElementById("course").value;

    if(name === "" || roll === "" || course === ""){
        alert("Please fill all fields");
        return;
    }

    students.push({
        name:name,
        roll:roll,
        course:course
    });

    saveData();
    displayStudents();

    document.getElementById("name").value="";
    document.getElementById("roll").value="";
    document.getElementById("course").value="";
}

function displayStudents(){

    let list =
    document.getElementById("studentList");

    list.innerHTML="";

    students.forEach((student,index)=>{

        list.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>
                <button class="delete-btn"
                onclick="deleteStudent(${index})">
                Delete
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("count").innerText =
    students.length;
}

function deleteStudent(index){

    if(confirm("Delete Student?")){

        students.splice(index,1);

        saveData();

        displayStudents();
    }
}

function searchStudent(){

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("#studentList tr");

    rows.forEach(row=>{

        let text =
        row.textContent.toLowerCase();

        if(text.includes(search)){
            row.style.display="";
        }else{
            row.style.display="none";
        }
    });
}

function saveData(){

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}