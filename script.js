const publications = [
  ["Potential Applications of the Internet of Things in Sustainable Rural Development in India","Shameemul Haque, Md. Alimul Haque, Moidur Rahman, Kailash Kumar and Sana Zeba · International Conference on Sustainable Computing (SUSCOM-2021), Springer Book Series AISC · DOI: 10.1007/978-981-16-4538-9_45 · January 2022"],
  ["The Role of Internet of Things (IoT) to Fight Against COVID-19","Shameemul Haque, Md. Alimul Haque, Deepa Sonal, Kailash Kumar and Moidur Rahman · DSMLAI-2021 · Accepted / Scopus indexed as stated in CV"],
  ["The Emergence of E-Learning as a Boon in the Pandemic Year 2020","Shameemul Haque, Afifa Bano and Md. Alimul Haque · Selected for the 8th International Conference on Computing for Sustainable Global Development, 2021"],
  ["Learning Management System Empowered by Machine Learning","Shameemul Haque, Md. Alimul Haque, Kailash Kumar and co-authors · AIP Conference Proceedings 2393, 020085 (2022) · DOI: 10.1063/5.0074278"],
  ["Device Access Control and Key Exchange (DACK) Protocol for Internet of Things","Shameemul Haque, Md. Alimul Haque and Nourah Almrezeq · International Journal of Cloud Applications and Computing, 12(1), 2022 · DOI: 10.4018/IJCAC.297103"],
  ["Proposed Sustainable and Efficient E-Learning Internet of Things (IoT) System through Blockchain Technology","Shameemul Haque, Md. Alimul Haque, Sana Zeba and Kailash Kumar · Sustainability, MDPI · 2021 · Accepted / indexed as stated in CV"],
  ["A Comprehensive Study of Cyber Security Attacks, Classification, and Countermeasures in the Internet of Things","Chapter in Digital Transformation and Challenges to Data Security and Privacy · IGI Global · February 2021 · DOI: 10.4018/978-1-7998-4201-9.ch004"],
  ["Web Content Mining: A New Approach","Chapter in Exploring the Scientific Research, Chapter 16 · AkiNik Publication, New Delhi · 2021"],
  ["Web Content Mining – A Tradition and Prospect","Emerging Trends in Management & Information Technology · National Press Associates"],
  ["Application of Internet of Medical Things (IoMT) for Improving Healthcare","Shameemul Haque, Deepa Sonal, Md. Alimul Haque and Kailash Kumar · Informatics in Medicine Unlocked, Elsevier · 2021 · Communicated as stated in CV"],
  ["IoT-based Model for Water Quality Monitoring and Filtering","Shameemul Haque, Deepa Sonal, Md. Alimul Haque, Ejaz Shakeb and Kailash Kumar · International Journal of System Assurance and Management, Springer · April 2021"],
  ["Comparison of Security in Wireless Communication Network with a Focus on WiFi and WiMAX","Shameemul Haque, N. K. Singh and Md. Alimul Haque · National Academy of Sciences, India, 84th Annual Session · 2014"],
  ["A Study on Cyber Security Challenges in the Current Scenario","Presented at Seminar on IoT and Cyber Security · Veer Kunwar Singh University · 2018"],
  ["Utilization of Media in Establishing the Image of Islam as a Religion of Peace","Afifa Bano and Shameemul Haque · International Conference on Islamic Awakening · Maldives · 2018"]
];

const list = document.getElementById("publicationList");
const showMoreButton = document.getElementById("showMorePubs");
let expanded = false;

function renderPublications() {
  list.innerHTML = "";
  publications.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "publication" + (!expanded && index >= 5 ? " hidden" : "");
    const number = document.createElement("span");
    number.className = "pub-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item[0];
    const details = document.createElement("p");
    details.textContent = item[1];
    content.append(title, details);
    article.append(number, content);
    list.appendChild(article);
  });
  showMoreButton.textContent = expanded ? "Show fewer publications −" : "Show more publications ＋";
  showMoreButton.style.display = publications.length <= 5 ? "none" : "inline-flex";
}

showMoreButton.addEventListener("click", () => {
  expanded = !expanded;
  renderPublications();
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderPublications();

const header = document.getElementById("siteHeader");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);

  let currentSection = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) {
      currentSection = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
  });
}, { passive: true });

document.querySelectorAll(".section, .hero").forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
