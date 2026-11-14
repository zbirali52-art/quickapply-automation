// options.js - Profile editor logic for QuickApply

let profileData = null;

document.addEventListener("DOMContentLoaded", () => {
  loadProfile();

  // Bind top & sidebar save buttons
  document.getElementById("btn-save-top").addEventListener("click", saveProfile);
  document.getElementById("btn-save-sidebar").addEventListener("click", saveProfile);

  // Reset button
  document.getElementById("btn-reset-defaults").addEventListener("click", () => {
    if (confirm("Reset profile to Zabir Ali's default resume details?")) {
      profileData = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
      populateForm(profileData);
      saveProfile();
    }
  });

  // Repeater add buttons
  document.getElementById("btn-add-experience").addEventListener("click", addExperienceItem);
  document.getElementById("btn-add-education").addEventListener("click", addEducationItem);
  document.getElementById("btn-add-qa").addEventListener("click", addQAItem);

  // Live skills tag updater
  document.getElementById("skills-textarea").addEventListener("input", updateSkillsTags);

  // Export / Import JSON
  document.getElementById("btn-export-json").addEventListener("click", exportJSON);
  document.getElementById("file-import-json").addEventListener("change", importJSON);

  // Smooth scroll navigation
  document.querySelectorAll(".nav-item").forEach(link => {
    link.addEventListener("click", (e) => {
      document.querySelectorAll(".nav-item").forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});

function showNotification(msg = "Profile saved successfully!") {
  const notif = document.getElementById("save-notification");
  notif.textContent = msg;
  notif.style.display = "block";
  setTimeout(() => {
    notif.style.display = "none";
  }, 3500);
}

function loadProfile() {
  chrome.storage.local.get(["userProfile"], (result) => {
    if (result.userProfile) {
      profileData = result.userProfile;
    } else {
      profileData = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
      chrome.storage.local.set({ userProfile: profileData });
    }
    populateForm(profileData);
  });
}

function populateForm(data) {
  // Personal
  const p = data.personal || {};
  document.getElementById("personal-firstName").value = p.firstName || "";
  document.getElementById("personal-lastName").value = p.lastName || "";
  document.getElementById("personal-fullName").value = p.fullName || "";
  document.getElementById("personal-email").value = p.email || "";
  document.getElementById("personal-phone").value = p.phone || "7977231602";
  document.getElementById("personal-phoneCountryCode").value = p.phoneCountryCode || "+91";
  document.getElementById("personal-headline").value = p.headline || "";
  document.getElementById("personal-summary").value = p.summary || "";
  document.getElementById("personal-yearsOfExperience").value = p.yearsOfExperience || "";
  document.getElementById("personal-currentRole").value = p.currentRole || "";
  document.getElementById("personal-currentCompany").value = p.currentCompany || "";
  document.getElementById("personal-linkedinUrl").value = p.linkedinUrl || "";
  document.getElementById("personal-githubUrl").value = p.githubUrl || "";
  document.getElementById("personal-portfolioUrl").value = p.portfolioUrl || "";

  // Address
  const a = data.address || {};
  document.getElementById("address-street").value = a.street || "";
  document.getElementById("address-city").value = a.city || "";
  document.getElementById("address-state").value = a.state || "";
  document.getElementById("address-zip").value = a.zip || "";
  document.getElementById("address-country").value = a.country || "";

  // Work Experience
  renderExperienceList(data.experience || []);

  // Education
  renderEducationList(data.education || []);

  // Skills
  const skillsList = data.skills || [];
  document.getElementById("skills-textarea").value = skillsList.join(", ");
  updateSkillsTags();

  // Preferences
  const pref = data.preferences || {};
  document.getElementById("pref-workAuth").value = pref.workAuthorization || "Yes";
  document.getElementById("pref-sponsorship").value = pref.visaSponsorship || "No";
  document.getElementById("pref-relocate").value = pref.willingToRelocate || "Yes";
  document.getElementById("pref-noticePeriod").value = pref.noticePeriod || "15 Days";
  document.getElementById("pref-jobType").value = pref.desiredJobType || "Full-time";
  document.getElementById("pref-workplaceType").value = pref.workplaceType || "Open to Remote, Hybrid, or On-site";
  document.getElementById("pref-desiredSalary").value = pref.desiredSalary || "Competitive";
  document.getElementById("pref-shifts").value = pref.shifts || "Flexible / Rotational Shifts";

  // Custom QA
  renderQAList(data.customQuestions || []);
}

function updateSkillsTags() {
  const text = document.getElementById("skills-textarea").value;
  const tagsContainer = document.getElementById("skills-tags");
  tagsContainer.innerHTML = "";

  const items = text.split(",").map(s => s.trim()).filter(Boolean);
  items.forEach(skill => {
    const span = document.createElement("span");
    span.className = "tag-badge";
    span.textContent = skill;
    tagsContainer.appendChild(span);
  });
}

// Experience List Management
function renderExperienceList(list) {
  const container = document.getElementById("experience-list");
  container.innerHTML = "";

  list.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "repeater-item";
    div.innerHTML = `
      <div class="repeater-header">
        <span>#${index + 1}: ${item.company || "Company"} — ${item.title || "Role"}</span>
        <button type="button" class="btn-delete-item" data-index="${index}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Company</label>
          <input type="text" class="exp-company" value="${item.company || ""}">
        </div>
        <div class="form-group">
          <label>Title / Role</label>
          <input type="text" class="exp-title" value="${item.title || ""}">
        </div>
        <div class="form-group">
          <label>Location</label>
          <input type="text" class="exp-location" value="${item.location || ""}">
        </div>
        <div class="form-group">
          <label>Dates (Start - End)</label>
          <input type="text" class="exp-dates" value="${item.startDate || ""} - ${item.endDate || "Present"}">
        </div>
        <div class="form-group span-2">
          <label>Responsibilities / Summary</label>
          <textarea class="exp-desc" rows="3">${item.description || ""}</textarea>
        </div>
      </div>
    `;

    div.querySelector(".btn-delete-item").addEventListener("click", () => {
      list.splice(index, 1);
      renderExperienceList(list);
    });

    container.appendChild(div);
  });
}

function addExperienceItem() {
  if (!profileData.experience) profileData.experience = [];
  profileData.experience.unshift({
    company: "",
    title: "",
    location: "",
    startDate: "",
    endDate: "",
    description: ""
  });
  renderExperienceList(profileData.experience);
}

// Education List Management
function renderEducationList(list) {
  const container = document.getElementById("education-list");
  container.innerHTML = "";

  list.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "repeater-item";
    div.innerHTML = `
      <div class="repeater-header">
        <span>#${index + 1}: ${item.degree || "Degree"} — ${item.school || "School"}</span>
        <button type="button" class="btn-delete-item" data-index="${index}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Degree / Qualification</label>
          <input type="text" class="edu-degree" value="${item.degree || ""}">
        </div>
        <div class="form-group">
          <label>Institution / University</label>
          <input type="text" class="edu-school" value="${item.school || ""}">
        </div>
        <div class="form-group">
          <label>Field of Study</label>
          <input type="text" class="edu-field" value="${item.fieldOfStudy || ""}">
        </div>
        <div class="form-group">
          <label>Year of Passing</label>
          <input type="text" class="edu-year" value="${item.endYear || ""}">
        </div>
      </div>
    `;

    div.querySelector(".btn-delete-item").addEventListener("click", () => {
      list.splice(index, 1);
      renderEducationList(list);
    });

    container.appendChild(div);
  });
}

function addEducationItem() {
  if (!profileData.education) profileData.education = [];
  profileData.education.unshift({
    degree: "",
    school: "",
    fieldOfStudy: "",
    endYear: ""
  });
  renderEducationList(profileData.education);
}

// Custom QA Management
function renderQAList(list) {
  const container = document.getElementById("qa-list");
  container.innerHTML = "";

  list.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "repeater-item";
    div.innerHTML = `
      <div class="repeater-header">
        <span>Q: ${item.question || "Custom Question"}</span>
        <button type="button" class="btn-delete-item" data-index="${index}">Remove</button>
      </div>
      <div class="form-group">
        <label>Question / Prompt keywords</label>
        <input type="text" class="qa-q" value="${item.question || ""}">
      </div>
      <div class="form-group">
        <label>Your Pre-drafted Answer</label>
        <textarea class="qa-a" rows="3">${item.answer || ""}</textarea>
      </div>
    `;

    div.querySelector(".btn-delete-item").addEventListener("click", () => {
      list.splice(index, 1);
      renderQAList(list);
    });

    container.appendChild(div);
  });
}

function addQAItem() {
  if (!profileData.customQuestions) profileData.customQuestions = [];
  profileData.customQuestions.push({ question: "", answer: "" });
  renderQAList(profileData.customQuestions);
}

// Save Profile to chrome.storage.local
function saveProfile(e) {
  if (e) e.preventDefault();

  // Read personal
  profileData.personal = {
    firstName: document.getElementById("personal-firstName").value.trim(),
    lastName: document.getElementById("personal-lastName").value.trim(),
    fullName: document.getElementById("personal-fullName").value.trim(),
    email: document.getElementById("personal-email").value.trim(),
    phone: document.getElementById("personal-phone").value.trim(),
    phoneCountryCode: document.getElementById("personal-phoneCountryCode").value.trim(),
    headline: document.getElementById("personal-headline").value.trim(),
    summary: document.getElementById("personal-summary").value.trim(),
    yearsOfExperience: document.getElementById("personal-yearsOfExperience").value.trim(),
    currentRole: document.getElementById("personal-currentRole").value.trim(),
    currentCompany: document.getElementById("personal-currentCompany").value.trim(),
    linkedinUrl: document.getElementById("personal-linkedinUrl").value.trim(),
    githubUrl: document.getElementById("personal-githubUrl").value.trim(),
    portfolioUrl: document.getElementById("personal-portfolioUrl").value.trim()
  };

  // Read address
  profileData.address = {
    street: document.getElementById("address-street").value.trim(),
    city: document.getElementById("address-city").value.trim(),
    state: document.getElementById("address-state").value.trim(),
    zip: document.getElementById("address-zip").value.trim(),
    country: document.getElementById("address-country").value.trim(),
    fullAddress: `${document.getElementById("address-city").value.trim()}, ${document.getElementById("address-state").value.trim()}, ${document.getElementById("address-country").value.trim()}`
  };

  // Read experience from DOM
  const expItems = [];
  document.querySelectorAll("#experience-list .repeater-item").forEach(el => {
    expItems.push({
      company: el.querySelector(".exp-company").value.trim(),
      title: el.querySelector(".exp-title").value.trim(),
      location: el.querySelector(".exp-location").value.trim(),
      startDate: el.querySelector(".exp-dates").value.trim(),
      description: el.querySelector(".exp-desc").value.trim()
    });
  });
  profileData.experience = expItems;

  // Read education from DOM
  const eduItems = [];
  document.querySelectorAll("#education-list .repeater-item").forEach(el => {
    eduItems.push({
      degree: el.querySelector(".edu-degree").value.trim(),
      school: el.querySelector(".edu-school").value.trim(),
      fieldOfStudy: el.querySelector(".edu-field").value.trim(),
      endYear: el.querySelector(".edu-year").value.trim()
    });
  });
  profileData.education = eduItems;

  // Read skills
  const skillsText = document.getElementById("skills-textarea").value;
  profileData.skills = skillsText.split(",").map(s => s.trim()).filter(Boolean);

  // Read preferences
  profileData.preferences = {
    workAuthorization: document.getElementById("pref-workAuth").value,
    visaSponsorship: document.getElementById("pref-sponsorship").value,
    willingToRelocate: document.getElementById("pref-relocate").value,
    noticePeriod: document.getElementById("pref-noticePeriod").value.trim(),
    desiredJobType: document.getElementById("pref-jobType").value.trim(),
    workplaceType: document.getElementById("pref-workplaceType").value.trim(),
    desiredSalary: document.getElementById("pref-desiredSalary").value.trim(),
    shifts: document.getElementById("pref-shifts").value.trim()
  };

  // Read custom QA
  const qaItems = [];
  document.querySelectorAll("#qa-list .repeater-item").forEach(el => {
    qaItems.push({
      question: el.querySelector(".qa-q").value.trim(),
      answer: el.querySelector(".qa-a").value.trim()
    });
  });
  profileData.customQuestions = qaItems;

  chrome.storage.local.set({ userProfile: profileData }, () => {
    showNotification("Profile updated successfully!");

    // Notify all active tabs that profile changed
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, { action: "profileUpdated" }, () => {
          if (chrome.runtime.lastError) {} // Ignore tabs where content script isn't loaded
        });
      });
    });
  });
}

function exportJSON() {
  const jsonStr = JSON.stringify(profileData, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `QuickApply_Profile_${(profileData.personal?.firstName || "Zabir")}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJSON(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const imported = JSON.parse(event.target.result);
      profileData = imported;
      populateForm(profileData);
      saveProfile();
      showNotification("Profile imported successfully!");
    } catch (err) {
      alert("Invalid JSON file: " + err.message);
    }
  };
  reader.readAsText(file);
}
