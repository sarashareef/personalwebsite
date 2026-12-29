export const profile = {
 name: "Sara Shareef",
 title: "Software Engineer",
 school: "Rutgers University — New Brunswick",
 degree: "B.S. in Computer Science",
 experience: [
  {company:"Citizens",role:"Software Engineer",date:"July 2026 – Present",points:["Developed Java/Spring Boot backend services, delivering fixes and features for 10+ tickets and reducing open defects in production-facing modules.","Triaged and remediated 20+ dependency and security findings using Nexus IQ and Fortify.","Contributed to Python and SQL ETL data pipelines for a data warehouse, writing transformation logic, validation checks and unit tests in a team of four."]},
  {company:"NJBDA / NJ Pathways",role:"Data Science Extern",date:"June – August 2024",points:["Researched 30+ institutional curricula to identify gaps and streamline credit transfers.","Built Python tools to automate course data extraction and analysis, reducing manual effort by 80%.","Synthesized findings with Google Gemini and Excel pivot tables for advisors."]},
  {company:"Mars Tech Solutions",role:"Software Developer Intern",date:"May – August 2023",points:["Worked with founders to define website requirements and designed user-facing features with HTML and JavaScript.","Launched a web platform using AWS EC2 and S3, achieving 99.9% uptime."]}
 ],
 skills:["Java","Python","C","C++","JavaScript","TypeScript","React","Angular","Spring Boot","Node.js","Flask","HTML & CSS","NumPy","MATLAB","AWS","SQL Server","Git & GitHub","Jenkins","Kafka","Jira","Confluence","Nexus IQ","Fortify","Wiz","Qualys","Excel","Figma","Adobe Photoshop"],
 projects:[
  {name:"Henna Design Recommender",repo:"henna-recommender",stack:"Python · Flask · JavaScript",desc:"Type a style like “minimal” or “bridal” to find matching henna designs. I used cosine similarity to rank images by how closely they match the search.",color:"#f9c0ce"},
  {name:"My Little Malloc",stack:"C · Memory management",desc:"Built custom malloc() and free() functions, identifying 100+ allocation errors and testing the library with 200+ test cases.",color:"#d3e3af"},
  {name:"TaxMate",repo:"TaxMate",stack:"JavaScript · HTML · CSS",desc:"Engineered a Chrome extension that calculates sales tax for 100+ ZIP codes and processed 1,000+ transactions using API data.",color:"#f9c0ce"},
  {name:"J.P. Morgan virtual experience",stack:"Forage · Software engineering",desc:"Resolved code dependencies and built a live data visualization using Perspective.",color:"#bcd8ed"}
 ],
 activities:[{name:"HackRU",role:"Marketing Organizer",desc:"Created social media content for 1,000+ followers and hackers."},{name:"Delta Phi Omega",role:"Historian",desc:"Curated Instagram content for a 2,000+ follower account and produced recruitment videos."}],
 // Replace these with Sara's own media when supplied.
 photoFiles:[], videoFiles:[], playlistUrl:"", githubUrl:"https://github.com/sarashareef", linkedInUrl:"https://www.linkedin.com/in/sara-shareef-859709252/", instagramUrl:"", email:""
};
export const drinks=[
 {name:"Corporate Latte",desc:"My life as a software engineer",color:"#bd684e",ingredients:["Espresso","Vanilla cream"],facts:["Citizens · Software Engineer","10+ backend tickets delivered","20+ security findings triaged and remediated"]},
 {name:"Matcha Major",desc:"The Rutgers chapter",color:"#8ea65a",ingredients:["Matcha","Oat milk"],facts:["Rutgers · B.S. Computer Science","Algorithms, systems programming and data science","Data Science Extern at NJBDA / NJ Pathways"]},
 {name:"Strawberry Stack",desc:"Languages, tools & skills",color:"#e78fa9",ingredients:["Strawberry milk","Vanilla cream"],facts:["Java, Python, C/C++ and JavaScript","React, Angular and Spring Boot","AWS, SQL, Git and Jenkins"]},
 {name:"Cherry on Top",desc:"Things I've built",color:"#b53b4c",ingredients:["Strawberry milk","Espresso"],facts:["My Little Malloc · 200+ tests","TaxMate · 100+ ZIP codes","J.P. Morgan virtual experience"]},
 {name:"Everything Special",desc:"A little bit of my whole resume",color:"#b38ed0",ingredients:["Matcha","Espresso","Strawberry milk","Oat milk"],facts:["Rutgers computer science graduate","Software engineer at Citizens","Projects, data science and creative marketing"]}
];
export const ingredients={
 "Espresso":{color:"#754431",note:"Java & Spring Boot: shipping backend improvements at Citizens."},
 "Matcha":{color:"#9db569",note:"Rutgers computer science: algorithms, architecture and data structures."},
 "Strawberry milk":{color:"#ef9fb2",note:"Creative development: React, JavaScript, Figma and web design."},
 "Vanilla cream":{color:"#efd4a1",note:"Security and automation: Nexus IQ, Fortify and Python."},
 "Oat milk":{color:"#efe2c4",note:"Data pipelines, SQL and data analysis."}
};
export const places=[
 {id:"cafe",name:"Career Cafe",sub:"Make a career latte",color:"#ef9cb1",label:"CAFE"},
 {id:"lab",name:"Code Lab",sub:"Open my project files",color:"#a4c2e2",label:"CODE"},
 {id:"records",name:"Record Shop",sub:"What's on repeat",color:"#c2a4df",label:"RECORDS"},
 {id:"photos",name:"Photo Booth",sub:"Life through my lens",color:"#f5b878",label:"PHOTO"},
 {id:"airport",name:"The Airport",sub:"Little travel memories",color:"#b5cc89",label:"TRAVEL"},
];
