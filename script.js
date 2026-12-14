document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

  
    let studentId = document.getElementById("studentId").value;
    let fullName = document.getElementById("fullName").value;
    let course = document.getElementById("course").value;
    let yearLevel = document.getElementById("yearLevel").value;


    let subject = document.getElementById("subject").value;
    let status = document.getElementById("status").value;

    document.getElementById("displayId").textContent = studentId;
    document.getElementById("displayName").textContent = fullName;
    document.getElementById("displayCourse").textContent = course;
    document.getElementById("displayYear").textContent = yearLevel;

    document.getElementById("displaySubject").textContent = subject;
    document.getElementById("displayStatus").textContent = status;

  
    document.getElementById("result").style.display = "block";

});