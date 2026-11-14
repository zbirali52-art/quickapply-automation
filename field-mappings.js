// field-mappings.js - Comprehensive field detection & keyword mapping

const FIELD_DEFINITIONS = [
  // 1. Current Role / Designation (High priority before generic fields)
  {
    key: "personal.currentRole",
    label: "Current Designation / Role",
    keywords: [
      /\bcurrent\s*designation\b/i,
      /\bdesignation\s*(\/|or)?\s*position\b/i,
      /\bcurrent\s*(job\s*)?title\b/i,
      /\bcurrent\s*role\b/i,
      /\bpresent\s*title\b/i,
      /\bcurrent\s*position\b/i,
      /\bdesignation\b/i,
      /\bjob\s*title\b/i
    ],
    attrKeywords: ["current_designation", "designation", "current_title", "current_role", "job_title", "position"],
    type: "text",
    getValue: (profile) => profile.personal.currentRole
  },

  // 2. Current Employer / Company Name (High priority)
  {
    key: "personal.currentCompany",
    label: "Current Employer / Company",
    keywords: [
      /\bcurrent\s*employer(\s*name)?\b/i,
      /\bcurrent\s*company(\s*name)?\b/i,
      /\bpresent\s*employer\b/i,
      /\bpresent\s*company\b/i,
      /\bmost\s*recent\s*company\b/i,
      /\bcompany\s*name\b/i,
      /\bemployer\s*name\b/i
    ],
    attrKeywords: ["current_employer", "current_company", "employer_name", "company_name", "employer", "company"],
    type: "text",
    getValue: (profile) => profile.personal.currentCompany
  },

  // 3. Location / City (Handles both Current Location, Employer Location, and City)
  {
    key: "address.city",
    label: "City / Location",
    keywords: [
      /\bcurrent\s*location\b/i,
      /\bemployer\s*location\b/i,
      /\bpresent\s*location\b/i,
      /\bwork\s*location\b/i,
      /\bcity\b/i,
      /\btown\b/i,
      /\bcandidate[_-]?city\b/i,
      /^location$/i
    ],
    attrKeywords: ["current_location", "employer_location", "location", "city", "town", "candidate_city"],
    type: "text",
    getValue: (profile) => profile.address.city
  },

  // 4. Country
  {
    key: "address.country",
    label: "Country",
    keywords: [
      /\bemployer\s*country\b/i,
      /\bcurrent\s*country\b/i,
      /\bcountry\b/i,
      /\bnation\b/i,
      /\bcandidate[_-]?country\b/i
    ],
    attrKeywords: ["country", "current_country", "employer_country", "candidate_country"],
    type: "select",
    getValue: (profile) => profile.address.country
  },

  // 5. Nationality
  {
    key: "personal.nationality",
    label: "Nationality",
    keywords: [
      /\bnationality\b/i,
      /\bcitizenship\b/i
    ],
    attrKeywords: ["nationality", "citizenship"],
    type: "select",
    getValue: (profile) => "Indian"
  },

  // 6. Total Experience (Years)
  {
    key: "personal.yearsOfExperience",
    label: "Total Experience (Years)",
    keywords: [
      /\btotal\s*work\s*experience\b/i,
      /\byears\s*of\s*experience\b/i,
      /\btotal\s*experience\b/i,
      /\bexperience\s*\(in\s*years\)\b/i
    ],
    attrKeywords: ["total_exp", "total_experience", "years_experience", "experience_years"],
    type: "text",
    getValue: (profile) => profile.personal.yearsOfExperience || "3"
  },

  // 7. Full Name
  {
    key: "personal.fullName",
    label: "Full Name",
    keywords: [
      /\bfull\s*name\b/i,
      /\bcomplete\s*name\b/i,
      /\byour\s*name\b/i,
      /\bcandidate[_-]?name\b/i,
      /^name$/i
    ],
    attrKeywords: ["fullname", "full_name", "full-name", "applicant_name", "candidatename"],
    type: "text",
    getValue: (profile) => profile.personal.fullName
  },

  // 8. First Name
  {
    key: "personal.firstName",
    label: "First Name",
    keywords: [
      /\bfirst\s*name\b/i,
      /\bgiven\s*name\b/i,
      /\bfname\b/i,
      /\bforename\b/i,
      /\bfirst_name\b/i,
      /\bcandidate[_-]?first[_-]?name\b/i
    ],
    attrKeywords: ["firstname", "first_name", "first-name", "fname", "givenname", "given-name"],
    type: "text",
    getValue: (profile) => profile.personal.firstName
  },

  // 9. Last Name
  {
    key: "personal.lastName",
    label: "Last Name",
    keywords: [
      /\blast\s*name\b/i,
      /\bsurname\b/i,
      /\bfamily\s*name\b/i,
      /\blname\b/i,
      /\blast_name\b/i,
      /\bcandidate[_-]?last[_-]?name\b/i
    ],
    attrKeywords: ["lastname", "last_name", "last-name", "lname", "surname", "familyname"],
    type: "text",
    getValue: (profile) => profile.personal.lastName
  },

  // 10. Email Address
  {
    key: "personal.email",
    label: "Email Address",
    keywords: [
      /\be[-]?mail\s*address\b/i,
      /\be[-]?mail\b/i,
      /\belectronic\s*mail\b/i,
      /\bcandidate[_-]?email\b/i
    ],
    attrKeywords: ["email", "e-mail", "email_address", "user_email", "applicant_email"],
    type: "email",
    getValue: (profile) => profile.personal.email
  },

  // 11. Phone Number (STRICT matching - prevents false positives on designation/employer/location)
  {
    key: "personal.phone",
    label: "Phone / Mobile Number",
    keywords: [
      /\bmobile\s*number\b/i,
      /\bphone\s*number\b/i,
      /\bcontact\s*number\b/i,
      /\bcell\s*phone\b/i,
      /\btelephone\b/i,
      /\bmobile\b/i,
      /\bcell\b/i,
      /\bphone\b/i
    ],
    // Only match attributes that strictly mean phone or mobile (NO generic "tel" substring)
    attrKeywords: ["phone_number", "phonenumber", "mobile_number", "mobilenumber", "cellphone", "telephone", "contact_number"],
    type: "tel",
    getValue: (profile) => profile.personal.phone // 7977231602
  },

  // 12. Phone Country Code
  {
    key: "personal.phoneCountryCode",
    label: "Country Code",
    keywords: [
      /\bcountry\s*code\b/i,
      /\bdialing\s*code\b/i,
      /\bdial\s*code\b/i,
      /\bphone\s*code\b/i
    ],
    attrKeywords: ["country_code", "dial_code", "phone_country_code", "countrycode"],
    type: "select",
    getValue: (profile) => profile.personal.phoneCountryCode
  },

  // 13. Headline
  {
    key: "personal.headline",
    label: "Headline / Title",
    keywords: [
      /\bheadline\b/i,
      /\bprofessional\s*headline\b/i,
      /\bdesired\s*title\b/i,
      /\bprofile\s*title\b/i
    ],
    attrKeywords: ["headline", "professional_headline", "desired_title"],
    type: "text",
    getValue: (profile) => profile.personal.headline
  },

  // 14. Professional Summary / Cover Letter
  {
    key: "personal.summary",
    label: "Summary / Bio",
    keywords: [
      /\bprofessional\s*summary\b/i,
      /\bsummary\b/i,
      /\babout\s*you\b/i,
      /\babout\s*yourself\b/i,
      /\bbio\b/i,
      /\bcover\s*letter\b/i,
      /\badditional\s*information\b/i,
      /\btell\s*us\s*about\s*yourself\b/i
    ],
    attrKeywords: ["summary", "bio", "about", "cover_letter", "coverletter"],
    type: "textarea",
    getValue: (profile) => profile.personal.summary
  },

  // 15. Address Line
  {
    key: "address.street",
    label: "Street Address",
    keywords: [
      /\bstreet\s*address\b/i,
      /\baddress\s*line\s*1\b/i,
      /\baddress\s*1\b/i,
      /\bstreet\b/i,
      /^address$/i
    ],
    attrKeywords: ["address1", "address_line_1", "line1", "street_address"],
    type: "text",
    getValue: (profile) => profile.address.street
  },

  // 16. State / Region
  {
    key: "address.state",
    label: "State / Province",
    keywords: [
      /\bstate\b/i,
      /\bprovince\b/i,
      /\bregion\b/i,
      /\bcandidate[_-]?state\b/i
    ],
    attrKeywords: ["state", "province", "region", "candidate_state"],
    type: "text",
    getValue: (profile) => profile.address.state
  },

  // 17. Postal / PIN Code
  {
    key: "address.zip",
    label: "Postal / Zip Code",
    keywords: [
      /\bzip\s*(code)?\b/i,
      /\bpostal\s*code\b/i,
      /\bpostcode\b/i,
      /\bpin\s*code\b/i,
      /\bpincode\b/i
    ],
    attrKeywords: ["zipcode", "postal_code", "pincode", "postalcode"],
    type: "text",
    getValue: (profile) => profile.address.zip
  },

  // 18. Online Profiles
  {
    key: "personal.linkedinUrl",
    label: "LinkedIn Profile",
    keywords: [
      /\blinkedin\b/i,
      /\blinked\s*in\b/i,
      /\blinkedin\s*profile\b/i,
      /\blinkedin\s*url\b/i
    ],
    attrKeywords: ["linkedin", "linkedin_url", "linkedin_profile"],
    type: "url",
    getValue: (profile) => profile.personal.linkedinUrl
  },
  {
    key: "personal.githubUrl",
    label: "GitHub Profile",
    keywords: [
      /\bgithub\b/i,
      /\bgit\s*repo\b/i,
      /\bgithub\s*url\b/i
    ],
    attrKeywords: ["github", "github_url"],
    type: "url",
    getValue: (profile) => profile.personal.githubUrl
  },
  {
    key: "personal.portfolioUrl",
    label: "Portfolio / Website",
    keywords: [
      /\bportfolio\b/i,
      /\bwebsite\b/i,
      /\bpersonal\s*site\b/i,
      /\bpersonal\s*website\b/i
    ],
    attrKeywords: ["portfolio", "personal_website", "web_site"],
    type: "url",
    getValue: (profile) => profile.personal.portfolioUrl
  },

  // 19. Skills
  {
    key: "skills",
    label: "Skills / Competencies",
    keywords: [
      /\bkey\s*skills\b/i,
      /\bskills\b/i,
      /\bcore\s*competencies\b/i,
      /\btechnologies\b/i
    ],
    attrKeywords: ["skills", "competencies", "key_skills"],
    type: "text",
    getValue: (profile) => profile.skills.join(", ")
  },

  // 20. Preferences / Work Auth
  {
    key: "preferences.workAuthorization",
    label: "Work Authorization",
    keywords: [
      /\bauthorized\s*to\s*work\b/i,
      /\blegally\s*authorized\b/i,
      /\bright\s*to\s*work\b/i,
      /\beligible\s*to\s*work\b/i
    ],
    attrKeywords: ["work_authorization", "legally_authorized"],
    type: "radio",
    getValue: (profile) => profile.preferences.workAuthorization || "Yes"
  },
  {
    key: "preferences.visaSponsorship",
    label: "Visa Sponsorship",
    keywords: [
      /\brequire\s*sponsorship\b/i,
      /\bvisa\s*sponsorship\b/i,
      /\bneed\s*sponsorship\b/i,
      /\bwill\s*you\s*now\s*or\s*in\s*the\s*future\s*require\b/i
    ],
    attrKeywords: ["visa_sponsorship", "require_sponsorship"],
    type: "radio",
    getValue: (profile) => profile.preferences.visaSponsorship || "No"
  },
  {
    key: "preferences.willingToRelocate",
    label: "Willing to Relocate",
    keywords: [
      /\bwilling\s*to\s*relocate\b/i,
      /\brelocation\b/i,
      /\bopen\s*to\s*relocat\w*\b/i
    ],
    attrKeywords: ["willing_to_relocate", "relocation"],
    type: "radio",
    getValue: (profile) => profile.preferences.willingToRelocate || "Yes"
  },
  {
    key: "preferences.noticePeriod",
    label: "Notice Period",
    keywords: [
      /\bnotice\s*period\b/i,
      /\bhow\s*soon\s*can\s*you\s*start\b/i,
      /\bearliest\s*start\s*date\b/i,
      /\bavailability\b/i
    ],
    attrKeywords: ["notice_period", "earliest_start", "availability"],
    type: "text",
    getValue: (profile) => profile.preferences.noticePeriod || "15 Days"
  },
  {
    key: "preferences.desiredSalary",
    label: "Desired Salary / CTC",
    keywords: [
      /\bdesired\s*salary\b/i,
      /\bexpected\s*salary\b/i,
      /\bexpected\s*ctc\b/i,
      /\bsalary\s*expectation\b/i,
      /\bmonthly\s*salary\b/i
    ],
    attrKeywords: ["desired_salary", "expected_salary", "expected_ctc", "salary_expectation"],
    type: "text",
    getValue: (profile) => profile.preferences.desiredSalary || "Competitive"
  },

  // 21. Gender & Demographics
  {
    key: "eeo.gender",
    label: "Gender",
    keywords: [
      /\bgender\b/i,
      /\bsex\b/i
    ],
    attrKeywords: ["gender", "sex"],
    type: "select",
    getValue: (profile) => profile.eeo?.gender || "Male"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FIELD_DEFINITIONS };
}
