// Traducciones al inglés. El español está escrito directamente en el HTML.
const EN = {
  navProjects: 'Projects',
  navSkills: 'Skills',
  navAbout: 'About',
  navContact: 'Contact',
  hello: "Hi, I'm",
  role: 'Software Engineer · Junior Full-Stack Developer',
  pitch: 'I build complete web applications that solve real problems for small businesses, from the database and the API to the screen the customer uses.',
  ctaProjects: 'See projects',
  ctaContact: 'Contact me',
  available: 'Open to remote work · Dominican Republic (UTC−4)',

  projectsTitle: 'Projects',
  projectsIntro: 'Complete apps with automated tests and documentation in Spanish and English.',
  code: 'View code →',
  site: 'Visit site →',
  privateCode: '(private code: it is a product for sale)',

  p1Title: 'Salones · loyalty app for beauty salons',
  p1Text: 'A multi-tenant app: clients sign up with a QR code and get coupons and a digital stamp card, and every day the salon sees who to message on WhatsApp (reminders, birthdays and rewards) without paying per message.',
  p1a: 'Roles (admin, owner, front desk), CSRF protection and login lockout',
  p1b: 'Database migrations with automatic backup',
  p1c: '83 automated tests with pytest',

  p2Title: 'School Grades · CRUD with React and a REST API',
  p2Text: 'My first program was written in C++ to work out grade averages for a school. I rebuilt it as a web app: students, subjects and grades by term, with report cards, averages and pass/fail computed instantly.',
  p2a: 'REST API with validation and clear errors (400, 404, 409)',
  p2b: 'React UI with no extra libraries, in Spanish and English',
  p2c: '69 automated tests with pytest',

  p3Title: 'e-CF Invoicing · point of sale with e-invoicing',
  p3Text: 'Point-of-sale and inventory system for shops that issues Dominican electronic tax receipts (DGII e-CF): it builds the XML, signs it with the company certificate and sends it to the tax authority.',
  p3a: 'XMLDSig signing (RSA-SHA256) and receipt QR code',
  p3b: 'Exclusive transactions so several tills can sell at once',
  p3c: 'Sales and profit reports, plus DGII form 607 export',

  p4Title: 'ClipsZom · AI-powered automatic clips',
  p4Text: 'Desktop program that turns a live stream or long video into vertical clips with subtitles. It finds the best moments by combining volume peaks, live chat and the transcript, and uses AI to score and title them. I sell it with licences.',
  p4a: 'Whisper transcription and ffmpeg editing',
  p4b: 'Windows installer and licence system',
  aiApi: 'AI API',

  skillsTitle: 'Skills',
  backend: 'Back end',
  frontend: 'Front end',
  mobile: 'Mobile',
  tools: 'Tools',
  restApis: 'REST APIs',
  responsive: 'mobile-first design',
  btPrint: 'Bluetooth printing',
  aiTools: 'AI coding tools',

  aboutTitle: 'About me',
  about0: 'I am a software engineering graduate from Universidad Abierta para Adultos (UAPA).',
  about1: 'I started programming in C++ to solve a concrete problem: working out grade averages for a school. Since then I have focused on the same thing: software people actually use in their business, like beauty salons, shops and lottery outlets.',
  about2: 'I like to understand the problem before writing code, to write automated tests and to keep everything documented. I am looking for my first junior developer role on a remote team where I can learn and contribute from day one.',
  langsTitle: 'Languages:',
  langs: 'Spanish (native) · English (basic, currently studying at INCAPRE)',

  contactTitle: "Let's talk",
  contactText: "Have an opening or a project? Write to me and I'll reply within 24 hours.",
  emailMe: 'Email me',
  footer: 'Hand-made with HTML, CSS and JavaScript',
}

const nodes = document.querySelectorAll('[data-i18n]')
const ES = {}
nodes.forEach((el) => { ES[el.dataset.i18n] = el.textContent })

const titles = {
  es: 'Ana Sánchez · Desarrolladora Full-Stack Junior',
  en: 'Ana Sánchez · Junior Full-Stack Developer',
}

function setLang(lang) {
  const dict = lang === 'en' ? EN : ES
  nodes.forEach((el) => { el.textContent = dict[el.dataset.i18n] ?? ES[el.dataset.i18n] })
  document.documentElement.lang = lang
  document.title = titles[lang]
  document.getElementById('lang').textContent = lang === 'en' ? 'ES' : 'EN'
  try { localStorage.setItem('lang', lang) } catch { /* modo privado */ }
}

// Idioma inicial: el que eligió antes, o el del navegador.
let saved = null
try { saved = localStorage.getItem('lang') } catch { /* modo privado */ }
const params = new URLSearchParams(location.search)
const initial = params.get('lang') || saved || (navigator.language.startsWith('es') ? 'es' : 'en')
setLang(initial === 'en' ? 'en' : 'es')

document.getElementById('lang').addEventListener('click', () => {
  setLang(document.documentElement.lang === 'en' ? 'es' : 'en')
})
