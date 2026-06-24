
async function loadData(){
  const res = await fetch('data/portfolio.json');
  const data = await res.json();

  document.getElementById("name").innerText = data.person.name;
  document.getElementById("title").innerText = data.person.title;
  document.getElementById("about").innerText = data.about;

  if (data.contact) {
    document.getElementById("contact-phone").innerHTML = `<a href="tel:${data.contact.phone}">${data.contact.phone}</a>`;
    document.getElementById("contact-email").innerHTML = `<a href="mailto:${data.contact.email}">${data.contact.email}</a>`;
    document.getElementById("contact-location").innerText = data.contact.location;
  }

  // skills
  const skillsDiv = document.getElementById("skills");
  data.skills.forEach(s=>{
    const span = document.createElement("span");
    span.className = "badge";
    span.innerText = s;
    skillsDiv.appendChild(span);
  });

  // projects
  const projectsDiv = document.getElementById("projects");
  data.projects.forEach(p=>{
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      ${p.methodology ? `<p><strong>Methodology:</strong> ${p.methodology}</p>` : ''}
      ${p.tools ? `<p><strong>Tools / Equipment:</strong> ${p.tools}</p>` : ''}
      ${p.results ? `<p><strong>Results:</strong> ${p.results}</p>` : ''}
    `;

    const imgDiv = document.createElement("div");
    card.appendChild(imgDiv);
    projectsDiv.appendChild(card);

    if(p.images){
      p.images.forEach(img=>{
        const image = document.createElement("img");
        image.src = img;
        imgDiv.appendChild(image);
      });
    }
  });

  // education
  const educationDiv = document.getElementById("education");
  data.education.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.degree}</h3>
      <p><strong>${item.institution}</strong> · ${item.year}</p>
      <p>${item.details}</p>
    `;
    educationDiv.appendChild(card);
  });

  // experience
  const experienceDiv = document.getElementById("experience");
  data.experience.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.role}</h3>
      <p><strong>${item.company}</strong> · ${item.period}</p>
      <p>${item.description}</p>
      ${item.bullets ? `<ul class="experience-bullets">${item.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
    `;
    experienceDiv.appendChild(card);
  });

  // Add CV download functionality
  const cvBtn = document.getElementById('cv-btn');
  cvBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    if (!data.resumePdf) {
      showNotification('CV PDF URL is not configured.', 'error');
      return;
    }

    const resumeUrl = data.resumePdf;
    if (window.location.protocol.startsWith('http')) {
      try {
        const response = await fetch(resumeUrl, { method: 'HEAD' });
        if (!response.ok) {
          throw new Error('Resume file not available');
        }
      } catch (error) {
        showNotification('Unable to download the CV. Please try again later.', 'error');
        return;
      }
    }

    const link = document.createElement('a');
    link.href = resumeUrl;
    link.setAttribute('download', resumeUrl.split('/').pop() || 'CV.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

function showNotification(message, type = 'error') {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification show ${type}`;
  clearTimeout(window.notificationTimeout);
  window.notificationTimeout = setTimeout(() => {
    notification.className = 'notification';
  }, 4000);
}

loadData();
