// Edit this file to change the content of the site.

export const profile = {
  name: "Siva Jyothika Oguri",
  short: "Siva Jyothika",
  greeting: "Hello, I’m Jyothika",
  role: "Software engineer in Hyderabad.",
  intro:
    "I build Java and Spring Boot services on AWS that move, match and search large volumes of data.",
  linkedin: "https://www.linkedin.com/in/siva-jyothika-oguri-2b44a9252/",
  github: "https://github.com/sivajyothika",
  photo: "source/Jyothiks_portfolio_photo.jpeg", // optional: put your photo in the public folder and write its path, e.g. "/me.jpg"
  email: "sivajyothika8@gmail.com", // optional: your email, shown as a fallback link
  // Free form backend: create a form at https://formspree.io (or web3forms.com),
  // then paste its URL here, e.g. "https://formspree.io/f/abcdwxyz".
  formEndpoint: "https://formspree.io/f/xyewajvd",
};


export const work = {
  title: "Work at Experian",
  subtitle: "Associate Software Engineer since October 2024. Intern from December 2023.",
  projects: [
    {
      name: "CMS",
      tag: "Matching and observability",
      text: "Solr-based matching, with Splunk monitoring connected to ServiceNow so issues are seen and tracked quickly.",
      tech: ["Solr", "Splunk", "ServiceNow", "Spring Boot"],
    },
    {
      name: "FMS",
      tag: "File processing",
      text: "Lambda-based batching of files, with RabbitMQ for messaging and S3 for storage.",
      tech: ["Lambda", "RabbitMQ", "S3"],
    },
    {
      name: "CINDS",
      tag: "Indexing",
      text: "OpenSearch indexing triggered through EventBridge and processed with Glue and Step Functions.",
      tech: ["OpenSearch", "EventBridge", "Glue", "Step Functions"],
    },
  ],
  intern: "Built CloudWatch dashboards for Solr and worked on company deduplication.",
};

export const skills = [
  { group: "Languages", items: "Java, Python, SQL" },
  { group: "Frameworks", items: "Spring Boot, Spring WebFlux" },
  { group: "Search", items: "Solr, OpenSearch" },
  { group: "Cloud", items: "EKS, Lambda, Glue, Step Functions, EventBridge, S3, CloudWatch" },
  { group: "Data and ML", items: "Machine learning, deep learning" },
];

export const education = [
  {
    title: "BTech, Computer Science (Data Science)",
    text: "KMIT, Hyderabad, 2020 to 2024. CGPA 9.39 out of 10, among the top 3 in the graduating batch.",
  },
  { title: "Intermediate", text: "Bashyam Junior College, Guntur. 96.9%." },
  {
    title: "Certificates",
    text: "AWS Cloud Practitioner, Verzeo Data Science internship, DataCamp Kubernetes, Edureka Apache Solr.",
  },
];

export const about = [
  "I’m a software engineer with a BTech in Computer Science (Data Science), and I graduated in the top 3 of my batch.",
  "At Experian I build Java and Spring Boot microservices on AWS, and I’ve worked on search, data pipelines and observability.",
  "I’m planning to do a master’s to deepen my knowledge and apply it to large-scale industry problems.",
];

export const facts = [
  { big: "9.39", label: "CGPA out of 10, top 3 of the batch" },
  { big: "Dec 2023", label: "when I joined Experian, first as an intern" },
  { big: "AWS", label: "Certified Cloud Practitioner" },
];
