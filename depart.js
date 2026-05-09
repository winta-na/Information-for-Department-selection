const display = document.getElementById('display-area');
let hasAccess = false;
let studentName = "";
const info = {
    "Computer Science": "CS is the study of computers, software systems, and computational theory.<br> It has a duration of 4th year.<br> It's internship is in summer after 3rd year.",
    "Software Engineering": "The engineering approach to developing reliable and efficient software applications. <br> It has a duration of 5th year.<br> It's internship is after first semister exam in 3rd year.",
    "Cyber Security": "Protecting computer systems and networks from information disclosure and theft. <br> It has a duration of 4th year.<br> It's internship is in summer after 3rd year.",
    "IT": "Managing technology and data systems for business and organizational needs.<br> It has a duration of 4th year.<br> It's internship is in summer after 3rd year.",
    "IS": "Managing technology and data systems for business and organizational needs.<br> It has a duration of 4th year.<br> It's internship is in summer after 3rd year."
};
function showHome() {
    display.innerHTML = `
        <div class="content-box">
            <h2>Welcome to the Portal</h2>
            <p>Click continue to register your details and explore our courses.</p>
            <button class="btn" onclick="showInfoForm()">Continue</button>
        </div>`;
}
function showInfoForm() {
    display.innerHTML = `
        <div class="content-box">
            <h2>Student Information</h2>
            <p>Enter your details to proceed.</p>
            <input type="text" id="nameBox" placeholder="Full Name">
            <input type="email" id="emailBox" placeholder="Email Address">
             <input type="text" id="campusNameBox" placeholder="campusName">
              <input type="text" id="cityNameBox" placeholder="cityName">
             <input type="text" id="idNo" placeholder="idNo">
            <button class="btn" onclick="validate()">Submit & Continue</button>
        </div>`;
}
function validate() {
    const name = document.getElementById('nameBox').value.trim();
    const email = document.getElementById('emailBox').value.trim();
    const campusName= document.getElementById('campusNameBox').value.trim();
    const cityName = document.getElementById('cityNameBox').value.trim();
     const idNo = document.getElementById('idNo').value.trim();
     

    if (name.trim() === "" || email.trim() === "" || campusName.trim() === "" || cityName.trim() === "" || idNo.trim() === "") {
      alert("Name, campusName, cityName and Email are required!");
    hasAccess=false;
    return;
}
 
 if(campusName !=="peda" && campusName !== "poly" && campusName !== "zenzelma" && campusName !== "sebatamit" && campusName !== "selam" ){
   alert("login from this camp is not permitted");
      hasAccess=false;
      return;
 }
    
 if(cityName !=="bahirdar"){
   alert("login from this city is not permitted");
 hasAccess=false;
 return;
}

if (isNaN(idNo)) {
    alert("only numbers allowed for id!");
    hasAccess = false;
    return;
}

if (idNo.length !== 7) {
    alert("ID number must be exactly 7 digits!");
    hasAccess = false;
    return;
}
 if(idNo.length !== 7){
 alert("idNo length is more han or less than the required length");
hasAccess=false;
return;
}
else{
    hasAccess=true;
    studentName="";
    showSuccess();
}
}
function showSuccess() {
    display.innerHTML = `
        <div class="content-box">
            <p class="success">✔️ Registration Successful!</p>
            <h2>Hello, ${studentName}</h2>
            <p>You can now browse the departments.</p>
            <button class="btn" onclick="showDepartments()">Go to Departments</button>
        </div>`;
}
function showDepartments() {
    if (!hasAccess) {
        alert("Access Denied! Fill out Student Info first.");
        showInfoForm();
        return;
    }
    display.innerHTML = `
        <div class="content-box">
            <h2>Choose a Department</h2>
            <button class="btn btn-dept" onclick="viewDetails('Computer Science')">Computer Science</button>
            <button class="btn btn-dept" onclick="viewDetails('Software Engineering')">Software Engineering</button>
            <button class="btn btn-dept" onclick="viewDetails('Cyber Security')">Cyber Security</button>
            <button class="btn btn-dept" onclick="viewDetails('IT')">Information Technology (IT)</button>
            <button class="btn btn-dept" onclick="viewDetails('IS')">Information System (IS)</button>
            </div>`;
}
function viewDetails(dept) {
    display.innerHTML = `
        <div class="content-box">
            <h2 style="color:#1abc9c">${dept}</h2>
            <p>${info[dept]}</p>
            <button class="btn" onclick="alert('Enrollment confirmed for ${studentName}!')">Enroll Now</button>
            <button class="btn btn-dept" style="margin-top:10px" onclick="showDepartments()">Back to List</button>
        </div>`;
}
function showContact() {
    display.innerHTML = `
        <div class="content-box">
            <h2>Contact Information</h2>
            <p>For inquiries, please reach out to us:</p>
            <p><strong>Email:</strong> yourname@example.com</p>
            <p>phoneNumber:"0987654311"</p>
            <button class="btn btn-dept" onclick="showHome()">Home</button>
        </div>`;
}
function checkAccess() {
    if (!hasAccess) showDepartments();
    else showInfoForm();
}
showHome();