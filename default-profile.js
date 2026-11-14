// default-profile.js - Preloaded with Zabir Ali's resume details
const DEFAULT_PROFILE = {
  personal: {
    fullName: "Zabir Ali",
    firstName: "Zabir",
    lastName: "Ali",
    email: "zbir.ali.52@gmail.com",
    phone: "7977231602",
    phoneCountryCode: "+91",
    fullPhone: "+917977231602",
    headline: "Customer Service, Fraud, & Operations Specialist",
    summary: "Performance-driven Customer Service, Fraud, and Operations Specialist with over 3 years of hands-on experience spanning high-volume omni-channel support, delivery telemetry operations, financial risk assessment, and consultative sales. Proven track record across Amazon, Teleperformance (JPMorgan Chase), Accenture (Verizon), First Credit Services, and Hexaware (Amazon USA) in driving CSAT, preventing fraud, and resolving complex escalations.",
    yearsOfExperience: "3.5",
    currentRole: "Customer Service Representative – Driver Support",
    currentCompany: "Amazon",
    portfolioUrl: "",
    linkedinUrl: "https://www.linkedin.com/in/zabir-ali",
    githubUrl: "",
    twitterUrl: ""
  },
  address: {
    street: "Gachibowli",
    city: "Hyderabad",
    state: "Telangana",
    zip: "500032",
    country: "India",
    fullAddress: "Hyderabad, Telangana, India"
  },
  experience: [
    {
      company: "Amazon",
      title: "Customer Service Representative – Driver Support",
      location: "Hyderabad, India",
      startDate: "2026-07",
      endDate: "",
      current: true,
      description: "Analyze real-time logistics telemetry data—including driver GPS coordinates, geo-fencing stamps, and scan timestamps—to resolve delivery exceptions and verify drop-off accuracy. Prevent logistics fraud, false delivery attempts, package misplacement, and driver app manipulation by auditing discrepancies in delivery scan logs. Conduct direct outbound customer verification calls to establish ground truth on disputed or high-risk Did Not Receive (DNR) claims. Log anomalies and unverified delivery attempts in internal CRM platforms, enforcing concession controls prior to authorizing replacements or refunds."
    },
    {
      company: "First Credit Services Inc. (Client: Credit One Bank)",
      title: "Collections Specialist / Customer Support",
      location: "Mumbai, India",
      startDate: "2026-05",
      endDate: "2026-06",
      current: false,
      description: "Managed first-party debt recovery operations and customer account inquiries while strictly adhering to banking regulations, disclosure laws, and data privacy protocols. Negotiated structured settlement solutions on delinquent accounts, de-escalating customer friction and recording precise audit logs."
    },
    {
      company: "Accenture India (Client: Verizon)",
      title: "Inbound Technical Sales & Service Representative",
      location: "Mumbai, India",
      startDate: "2025-10",
      endDate: "2026-05",
      current: false,
      description: "Consulted inbound customers to evaluate telecommunications service needs, recommending tailored hardware and 5G service plans. Audited multi-line accounts using Salesforce CRM to reconcile complex billing discrepancies, rate plan variances, and unexpected charges. Executed primary identity authentication prior to device upgrades and plan activations. Consistently surpassed monthly targets across sales conversion, quality assurance, and First-Contact Resolution (FCR)."
    },
    {
      company: "Teleperformance (Client: JPMorgan Chase)",
      title: "Consultant Fraud Specialist (Senior Customer Representative)",
      location: "Mumbai, India",
      startDate: "2024-04",
      endDate: "2025-10",
      current: false,
      description: "Monitored real-time credit card transactions to detect and prevent unauthorized charges, card-not-present (CNP) fraud, and organized fraud rings. Identified high-risk Account Takeover (ATO) markers—such as sudden profile modifications, password resets, and multi-location login spikes. Utilized LexisNexis identity suites and MFA protocols to authenticate cardholders; managed end-to-end fraud dispute intake and provisional credit issuances."
    },
    {
      company: "Hexaware Technologies (Client: Amazon.com US)",
      title: "Operations Executive / Customer Representative",
      location: "Nagpur, India",
      startDate: "2023-06",
      endDate: "2024-03",
      current: false,
      description: "Delivered high-quality customer care for Amazon US e-commerce customers across inbound phone and chat channels. Managed high daily call volumes focused on order fulfillment, tracking, refunds, and tier-1 technical support under strict SLAs."
    }
  ],
  education: [
    {
      school: "G.H. Raisoni College / Nagpur University (RTMNU)",
      degree: "Bachelor of Commerce in Computer Application (BCCA)",
      fieldOfStudy: "Commerce and Computer Applications",
      location: "Nagpur, India",
      startYear: "2023",
      endYear: "2026",
      gpa: ""
    },
    {
      school: "Bhavans B.P. Vidya Mandir",
      degree: "High School (CBSE)",
      fieldOfStudy: "Commerce / General",
      location: "Nagpur, India",
      startYear: "2017",
      endYear: "2019",
      gpa: ""
    }
  ],
  skills: [
    "Customer Support",
    "Omni-channel Support",
    "Voice Support",
    "Email & Chat Support",
    "First Contact Resolution (FCR)",
    "Customer Satisfaction (CSAT)",
    "Fraud & Risk Management",
    "Credit Card Fraud",
    "Account Takeover (ATO) Detection",
    "DNR Disputes",
    "LexisNexis Risk Software",
    "Logistics & Telemetry Diagnostics",
    "GPS & Timestamp Audits",
    "False Status Prevention",
    "Consultative Sales",
    "Billing Auditing",
    "PCI-DSS Compliance",
    "FDCPA Compliance",
    "Salesforce CRM",
    "Amazon Logistics Telemetry Tools",
    "Internal Ticketing Platforms",
    "MFA Protocols",
    "Fraud Claim & Chargeback Tools",
    "Advanced MS Excel (Pivot Tables, VLOOKUP)",
    "SQL (MySQL / SQL Server)",
    "Avaya",
    "Genesys"
  ],
  preferences: {
    workAuthorization: "Yes",
    visaSponsorship: "No",
    willingToRelocate: "Yes",
    noticePeriod: "Immediate / 15 Days",
    desiredJobType: "Full-time",
    workplaceType: "Open to Remote, Hybrid, or On-site",
    shifts: "Flexible / Rotational Shifts",
    desiredSalary: "Competitive / Market Standard",
    currentSalary: ""
  },
  eeo: {
    gender: "Male",
    race: "Asian",
    veteranStatus: "No",
    disabilityStatus: "No"
  },
  customQuestions: [
    { question: "Why do you want to work here?", answer: "I am passionate about delivering exceptional customer experiences and protecting users from operational and security risks. My hands-on background in customer operations, fraud mitigation, and high-volume problem resolution aligns directly with your team's mission to maintain world-class service standards." },
    { question: "What is your notice period?", answer: "15 to 30 days (negotiable / can join early)." },
    { question: "Are you comfortable working in rotational shifts?", answer: "Yes, fully comfortable working in 24/7 rotational shifts and weekend schedules as required." },
    { question: "What are your salary expectations?", answer: "Open to discussion based on role responsibilities and industry standards." }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DEFAULT_PROFILE };
}
