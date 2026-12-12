const jobForm = document.getElementById("jobForm");
const formMessage = document.getElementById("formMessage");

jobForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(jobForm);
  const application = {
    fullName: data.get("fullName").trim(),
    email: data.get("email").trim(),
    phone: data.get("phone").trim(),
    location: data.get("location").trim(),
    position: data.get("position"),
    experience: data.get("experience"),
    education: data.get("education"),
    joiningDate: data.get("joiningDate"),
    skills: data.get("skills").trim(),
    resume: data.get("resume").trim(),
    coverLetter: data.get("coverLetter").trim(),
    submittedAt: new Date().toISOString()
  };

  if (!/^\d{10}$/.test(application.phone)) {
    showMessage("Please enter a valid 10-digit phone number.", "#b94350");
    return;
  }

  if (application.resume && !/^https?:\/\//i.test(application.resume)) {
    showMessage("Please enter a valid resume URL beginning with http:// or https://.", "#b94350");
    return;
  }

  const applications = JSON.parse(localStorage.getItem("jobApplications") || "[]");
  applications.push(application);
  localStorage.setItem("jobApplications", JSON.stringify(applications));

  showMessage("Your application has been submitted successfully!", "#278052");
  jobForm.reset();
});

function showMessage(text, color) {
  formMessage.textContent = text;
  formMessage.style.color = color;
}
