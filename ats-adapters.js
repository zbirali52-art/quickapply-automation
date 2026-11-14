// ats-adapters.js - Platform specific adapters for ATS and Job Boards

const ATS_ADAPTERS = {
  // 1. Naukrigulf & Naukri Adapter (Crucial for Middle East & India job portals)
  naukri: {
    name: "Naukrigulf / Naukri",
    match: () => {
      return (
        window.location.host.includes("naukrigulf.com") ||
        window.location.host.includes("naukri.com") ||
        document.querySelector(".naukri-app") !== null
      );
    },
    fill: (profile, fillFieldFn) => {
      let count = 0;

      // Helper to find input by examining surrounding label/heading text
      const findFieldByVisibleLabel = (regex, selector = "input:not([type='hidden']), select, textarea") => {
        // Method A: Check for explicit labels
        const labels = Array.from(document.querySelectorAll("label, span, div, p"));
        for (const el of labels) {
          // If this element contains the text and has no complex child text
          const text = el.innerText ? el.innerText.trim() : el.textContent.trim();
          if (regex.test(text) && text.length < 50) {
            // Find input in parent container or next siblings
            let container = el.parentElement;
            for (let depth = 0; depth < 3 && container; depth++) {
              const target = container.querySelector(selector);
              if (target && target !== el) return target;
              container = container.parentElement;
            }
          }
        }

        // Method B: Check placeholders
        const inputs = Array.from(document.querySelectorAll(selector));
        for (const input of inputs) {
          if (input.placeholder && regex.test(input.placeholder)) {
            return input;
          }
        }

        return null;
      };

      // 1. Current Designation / Position
      const desigInput = findFieldByVisibleLabel(/Current Designation|Designation \/ Position|Designation/i);
      if (desigInput && desigInput.value !== profile.personal.currentRole) {
        fillFieldFn(desigInput, profile.personal.currentRole, "Current Designation");
        count++;
      }

      // 2. Current Employer Name
      const empInput = findFieldByVisibleLabel(/Current Employer|Employer Name/i);
      if (empInput && empInput.value !== profile.personal.currentCompany) {
        fillFieldFn(empInput, profile.personal.currentCompany, "Current Employer");
        count++;
      }

      // 3. Employer Location
      const empLocInput = findFieldByVisibleLabel(/Employer Location/i);
      if (empLocInput && empLocInput.value !== profile.address.city) {
        fillFieldFn(empLocInput, profile.address.city, "Employer Location");
        count++;
      }

      // 4. Current Location
      const curLocInput = findFieldByVisibleLabel(/^Current Location/i);
      if (curLocInput && curLocInput.value !== profile.address.city) {
        fillFieldFn(curLocInput, profile.address.city, "Current Location");
        count++;
      }

      // 5. Total Work Experience (Years & Months)
      const expYearsInput = findFieldByVisibleLabel(/Total Work Experience/i, "input[type='text'], input[type='number']");
      if (expYearsInput && !expYearsInput.value) {
        fillFieldFn(expYearsInput, profile.personal.yearsOfExperience || "3", "Experience Years");
        count++;
      }

      // 6. Full Name
      const nameInput = findFieldByVisibleLabel(/^Full Name|^Name$/i);
      if (nameInput && nameInput.value !== profile.personal.fullName) {
        fillFieldFn(nameInput, profile.personal.fullName, "Full Name");
        count++;
      }

      // 7. Mobile Number
      const mobileInput = findFieldByVisibleLabel(/Mobile Number|Phone Number/i, "input[type='tel'], input[type='text']");
      if (mobileInput && mobileInput.value !== profile.personal.phone) {
        fillFieldFn(mobileInput, profile.personal.phone, "Mobile Number");
        count++;
      }

      // 8. Gender Button / Radio
      const genderButtons = Array.from(document.querySelectorAll("button, label, span"));
      for (const btn of genderButtons) {
        if (btn.innerText && btn.innerText.trim().toLowerCase() === "male") {
          btn.click();
          count++;
          break;
        }
      }

      // 9. Select Dropdowns (Country, Nationality)
      const selects = document.querySelectorAll("select, div[class*='select'], div[class*='dropdown']");
      for (const sel of selects) {
        const text = sel.parentElement ? sel.parentElement.innerText : "";
        if (/Employer Country|Current Country/i.test(text)) {
          fillFieldFn(sel, profile.address.country, "Country");
          count++;
        } else if (/Nationality/i.test(text)) {
          fillFieldFn(sel, "Indian", "Nationality");
          count++;
        }
      }

      return count;
    }
  },

  // 2. Greenhouse
  greenhouse: {
    name: "Greenhouse",
    match: () => {
      return (
        window.location.host.includes("greenhouse.io") ||
        document.querySelector("#application_form") !== null ||
        document.querySelector("form#new_application") !== null
      );
    },
    fill: (profile, fillFieldFn) => {
      const fieldMap = [
        { selector: '#first_name, input[name*="first_name"]', value: profile.personal.firstName, label: "First Name" },
        { selector: '#last_name, input[name*="last_name"]', value: profile.personal.lastName, label: "Last Name" },
        { selector: '#email, input[name*="email"]', value: profile.personal.email, label: "Email" },
        { selector: '#phone, input[name*="phone"]', value: profile.personal.phone, label: "Phone" },
        { selector: '#job_application_answers_attributes_0_text_value, input[name*="linkedin"]', value: profile.personal.linkedinUrl, label: "LinkedIn" },
        { selector: '#job_application_answers_attributes_1_text_value, input[name*="website"]', value: profile.personal.portfolioUrl, label: "Website" },
      ];

      let count = 0;
      for (const item of fieldMap) {
        const el = document.querySelector(item.selector);
        if (el) {
          fillFieldFn(el, item.value, item.label);
          count++;
        }
      }
      return count;
    }
  },

  // 3. Lever
  lever: {
    name: "Lever",
    match: () => {
      return (
        window.location.host.includes("lever.co") ||
        document.querySelector(".application-form") !== null ||
        document.querySelector("form#application-form") !== null
      );
    },
    fill: (profile, fillFieldFn) => {
      const fieldMap = [
        { selector: 'input[name="name"]', value: profile.personal.fullName, label: "Full Name" },
        { selector: 'input[name="email"]', value: profile.personal.email, label: "Email" },
        { selector: 'input[name="phone"]', value: profile.personal.phone, label: "Phone" },
        { selector: 'input[name="org"]', value: profile.personal.currentCompany, label: "Current Company" },
        { selector: 'input[name="urls[LinkedIn]"]', value: profile.personal.linkedinUrl, label: "LinkedIn URL" },
        { selector: 'input[name="urls[Twitter]"]', value: profile.personal.twitterUrl, label: "Twitter URL" },
        { selector: 'input[name="urls[GitHub]"]', value: profile.personal.githubUrl, label: "GitHub URL" },
        { selector: 'input[name="urls[Portfolio]"], input[name="urls[Other]"]', value: profile.personal.portfolioUrl, label: "Portfolio URL" },
        { selector: 'textarea[name="comments"]', value: profile.personal.summary, label: "Additional Info" }
      ];

      let count = 0;
      for (const item of fieldMap) {
        const el = document.querySelector(item.selector);
        if (el) {
          fillFieldFn(el, item.value, item.label);
          count++;
        }
      }
      return count;
    }
  },

  // 4. Workday
  workday: {
    name: "Workday",
    match: () => {
      return (
        window.location.host.includes("myworkdayjobs.com") ||
        window.location.host.includes("myworkday.com") ||
        document.querySelector('[data-automation-id="workdayApplication"]') !== null
      );
    },
    fill: (profile, fillFieldFn) => {
      const fieldMap = [
        { selector: '[data-automation-id="legalNameSection_firstName"]', value: profile.personal.firstName, label: "First Name" },
        { selector: '[data-automation-id="legalNameSection_lastName"]', value: profile.personal.lastName, label: "Last Name" },
        { selector: '[data-automation-id="email"]', value: profile.personal.email, label: "Email" },
        { selector: '[data-automation-id="phone-number"]', value: profile.personal.phone, label: "Phone" },
        { selector: '[data-automation-id="addressSection_addressLine1"]', value: profile.address.street, label: "Address Line 1" },
        { selector: '[data-automation-id="addressSection_city"]', value: profile.address.city, label: "City" },
        { selector: '[data-automation-id="addressSection_postalCode"]', value: profile.address.zip, label: "Postal Code" }
      ];

      let count = 0;
      for (const item of fieldMap) {
        const el = document.querySelector(item.selector);
        if (el) {
          fillFieldFn(el, item.value, item.label);
          count++;
        }
      }
      return count;
    }
  },

  // 5. LinkedIn Easy Apply
  linkedin: {
    name: "LinkedIn Easy Apply",
    match: () => {
      return (
        window.location.host.includes("linkedin.com") &&
        (document.querySelector(".jobs-easy-apply-modal") !== null ||
         document.querySelector(".jobs-apply-form") !== null)
      );
    },
    fill: (profile, fillFieldFn) => {
      let count = 0;
      const modal = document.querySelector(".jobs-easy-apply-modal") || document.body;

      // Phone number
      const phoneInput = modal.querySelector('input[id*="phoneNumber"], input[name*="phoneNumber"]');
      if (phoneInput) {
        fillFieldFn(phoneInput, profile.personal.phone, "Phone");
        count++;
      }

      // Email
      const emailInput = modal.querySelector('input[id*="email"], input[name*="email"]');
      if (emailInput) {
        fillFieldFn(emailInput, profile.personal.email, "Email");
        count++;
      }

      return count;
    }
  },

  // 6. Indeed
  indeed: {
    name: "Indeed",
    match: () => {
      return (
        window.location.host.includes("indeed.com") ||
        document.querySelector("#ia-container") !== null
      );
    },
    fill: (profile, fillFieldFn) => {
      const fieldMap = [
        { selector: 'input#input-applicant\\.name', value: profile.personal.fullName, label: "Full Name" },
        { selector: 'input#input-applicant\\.email', value: profile.personal.email, label: "Email" },
        { selector: 'input#input-applicant\\.phoneNumber', value: profile.personal.phone, label: "Phone" },
        { selector: 'input[name*="city"], input#input-applicant\\.city', value: profile.address.city, label: "City" }
      ];

      let count = 0;
      for (const item of fieldMap) {
        const el = document.querySelector(item.selector);
        if (el) {
          fillFieldFn(el, item.value, item.label);
          count++;
        }
      }
      return count;
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ATS_ADAPTERS };
}
