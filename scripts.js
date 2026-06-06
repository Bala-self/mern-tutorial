/* ============================
   MERN Masterclass Platform JS
   ============================ */

/* Roadmap Data */
const roadmap = [
  { title: 'Introduction', desc: 'What is MERN, architecture overview, request lifecycle', link: '#introduction', color: 'indigo' },
  { title: 'HTML5', desc: 'Semantic markup, forms, media, accessibility, SEO, APIs', link: '#html', color: 'orange' },
  { title: 'CSS', desc: 'Selectors, box model, flexbox, grid, animations, modern features', link: '#css', color: 'blue' },
  { title: 'React', desc: 'Components, hooks, state, patterns, concurrent features, testing', link: '#react', color: 'cyan' },
  { title: 'Node.js', desc: 'Event loop, async patterns, modules, clustering, streams', link: '#node', color: 'green' },
  { title: 'Express.js', desc: 'Middleware, routing, controllers, error handling, structure', link: '#express', color: 'slate' },
  { title: 'MongoDB', desc: 'Schemas, CRUD, aggregation, indexing, Atlas, Mongoose', link: '#mongodb', color: 'green' },
  { title: 'React', desc: 'Components, hooks, context, Redux, patterns, lazy loading', link: '#react', color: 'cyan' },
  { title: 'APIs', desc: 'REST, GraphQL, versioning, Axios, response standards', link: '#apis', color: 'indigo' },
  { title: 'Security', desc: 'JWT, OAuth, bcrypt, helmet, CSRF, HTTPS, input sanitization', link: '#security', color: 'red' },
  { title: 'Performance', desc: 'Redis caching, query optimization, compression, lazy loading', link: '#performance', color: 'yellow' },
  { title: 'Responsive Design', desc: 'Tailwind CSS, mobile-first, grid/flex, breakpoints', link: '#responsive', color: 'pink' },
  { title: 'Tools', desc: 'Axios, Mongoose, Redux Toolkit, dotenv, nodemon, Jest', link: '#tools', color: 'slate' },
  { title: 'System Design', desc: 'Monolith vs microservices, case studies, architecture', link: '#system-design', color: 'violet' },
  { title: 'Deployment', desc: 'Docker, CI/CD, Vercel, Heroku, AWS, best practices', link: '#deployment', color: 'blue' },
];

function renderRoadmap() {
  const container = document.getElementById('roadmapContainer');
  container.innerHTML = roadmap.map((step, i) => {
    const isEven = i % 2 === 0;
    const alignClass = isEven ? 'sm:flex-row' : 'sm:flex-row-reverse';
    const textClass = isEven ? 'sm:text-right' : 'sm:text-left';
    return `
      <div class="relative flex items-center ${alignClass} gap-6">
        <div class="hidden sm:block w-1/2 ${textClass}">
          <a href="${step.link}" class="block p-5 rounded-xl bg-slate-800/40 border border-slate-700/40 hover:border-slate-600 hover:bg-slate-800/60 transition group">
            <div class="text-sm font-semibold text-${step.color}-400 mb-1">Step ${i+1}</div>
            <div class="text-white font-bold text-lg group-hover:text-${step.color}-300 transition">${step.title}</div>
            <div class="text-slate-400 text-sm mt-1">${step.desc}</div>
          </a>
        </div>
        <div class="roadmap-dot w-5 h-5 rounded-full bg-slate-700 border-2 border-${step.color}-500 shrink-0 z-10"></div>
        <div class="sm:hidden flex-1">
          <a href="${step.link}" class="block p-4 rounded-xl bg-slate-800/40 border border-slate-700/40">
            <div class="text-sm font-semibold text-${step.color}-400 mb-1">Step ${i+1}</div>
            <div class="text-white font-bold">${step.title}</div>
            <div class="text-slate-400 text-sm mt-1">${step.desc}</div>
          </a>
        </div>
        <div class="hidden sm:block w-1/2"></div>
      </div>
    `;
  }).join('');
}

/* Glossary Data */
const glossary = [
  { term: 'BSON', def: 'Binary JSON. MongoDB stores data in BSON, a binary-encoded serialization of JSON-like documents. Supports more data types than JSON.' },
  { term: 'Middleware', def: 'Functions that execute during the request/response lifecycle. In Express, they have access to req, res, and next().' },
  { term: 'JWT', def: 'JSON Web Token. A compact, self-contained way to transmit information between parties as a JSON object, digitally signed.' },
  { term: 'Virtual DOM', def: 'A lightweight JavaScript representation of the real DOM. React uses it to compute minimal updates efficiently.' },
  { term: 'Replica Set', def: 'A group of MongoDB processes that maintain the same data set for high availability and redundancy.' },
  { term: 'Aggregation Pipeline', def: 'A MongoDB framework for data transformation, composed of stages that process documents sequentially.' },
  { term: 'Hook', def: 'Functions that let you use React state and lifecycle features in functional components (e.g., useState, useEffect).' },
  { term: 'SSR', def: 'Server-Side Rendering. Rendering React components on the server to send fully formed HTML to the client for faster initial load.' },
  { term: 'CORS', def: 'Cross-Origin Resource Sharing. A security mechanism that controls how resources on a server can be requested from another domain.' },
  { term: 'Helmet', def: 'An Express middleware that sets HTTP response headers to protect against well-known web vulnerabilities.' },
  { term: 'CSRF', def: 'Cross-Site Request Forgery. An attack that tricks the user into performing unintended actions. Mitigated with tokens.' },
  { term: 'XSS', def: 'Cross-Site Scripting. Injection of malicious scripts into web pages viewed by other users. Sanitize all inputs.' },
  { term: 'Redis', def: 'An in-memory data structure store used as a database, cache, and message broker. Extremely fast for hot data.' },
  { term: 'Nodemon', def: 'A utility that monitors Node.js applications for changes and automatically restarts the server.' },
  { term: 'sharding', def: 'Distributing MongoDB data across multiple servers to handle large data sets and high throughput operations.' },
  { term: 'CI/CD', def: 'Continuous Integration / Continuous Deployment. Automating build, test, and deployment pipelines.' },
  { term: 'Docker', def: 'A platform for developing, shipping, and running applications in isolated containers.' },
  { term: 'Event Loop', def: 'The mechanism that allows Node.js to perform non-blocking I/O operations despite JavaScript being single-threaded.' },
  { term: 'REST', def: 'Representational State Transfer. An architectural style for networked applications using stateless HTTP requests.' },
  { term: 'GraphQL', def: 'A query language for APIs that allows clients to request exactly the data they need, reducing over-fetching.' },
  { term: 'bcrypt', def: 'A password-hashing function designed to be slow and resistant to brute-force attacks via salt rounds.' },
  { term: 'OAuth 2.0', def: 'An authorization framework enabling third-party applications to obtain limited access to a user\'s account.' },
  { term: 'Rate Limiting', def: 'Restricting the number of API requests a client can make in a given time period to prevent abuse.' },
  { term: 'Lazy Loading', def: 'Deferring the loading of non-critical resources until they are needed, reducing initial bundle size.' },
  { term: 'Memoization', def: 'Caching the result of expensive function calls and returning the cached result when the same inputs occur again.' },
];

function renderGlossary() {
  const container = document.getElementById('glossaryContent');
  container.innerHTML = glossary.map(item => `
    <div class="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
      <div class="font-semibold text-white text-sm mb-1">${item.term}</div>
      <div class="text-sm text-slate-400 leading-relaxed">${item.def}</div>
    </div>
  `).join('');
}

function toggleGlossary() {
  const modal = document.getElementById('glossaryModal');
  const panel = document.getElementById('glossaryPanel');
  const isOpen = modal.classList.contains('glossary-open');
  if (isOpen) {
    modal.classList.remove('glossary-open');
    setTimeout(() => modal.classList.add('hidden'), 300);
  } else {
    modal.classList.remove('hidden');
    requestAnimationFrame(() => modal.classList.add('glossary-open'));
  }
}

/* Quiz Data */
const quizzes = {
  intro: [
    { q: 'What does the "M" in MERN stand for?', options: ['MySQL','MongoDB','Mongoose','Markdown'], a: 1 },
    { q: 'Which component handles the request lifecycle first?', options: ['MongoDB','React','Express Middleware','Redux'], a: 2 },
    { q: 'What format is natively used between all MERN layers?', options: ['XML','BSON','JSON','YAML'], a: 2 },
  ],
  node: [
    { q: 'What is the Node.js event loop powered by?', options: ['V8','libuv','React','Express'], a: 1 },
    { q: 'Which pattern replaced callbacks in modern Node.js?', options: ['Promises / Async-Await','Streams','Clusters','Threads'], a: 0 },
    { q: 'What module enables multi-core utilization?', options: ['http','cluster','events','crypto'], a: 1 },
  ],
  express: [
    { q: 'What signature do Express error handlers use?', options: ['(req, res)','(err, req, res, next)','(next, err)','(res, req, err)'], a: 1 },
    { q: 'Which function passes control to the next middleware?', options: ['next()','continue()','pass()','forward()'], a: 0 },
    { q: 'Where is route logic typically stored in a company structure?', options: ['server.js','controllers/','public/','models/'], a: 1 },
  ],
  mongodb: [
    { q: 'What does Mongoose provide over raw MongoDB?', options: ['Faster queries','Schema modeling & validation','SQL support','GraphQL resolver'], a: 1 },
    { q: 'Which pipeline stage joins documents from another collection?', options: ['$group','$match','$lookup','$project'], a: 2 },
    { q: 'What is the best practice for read performance on large collections?', options: ['Delete old data','Add indexes','Use nested loops','Avoid projection'], a: 1 },
  ],
  react: [
    { q: 'Which hook is used for side effects in functional components?', options: ['useState','useRef','useEffect','useContext'], a: 2 },
    { q: 'What does Redux Toolkit reduce?', options: ['Bundle size','Boilerplate','Rendering speed','API calls'], a: 1 },
    { q: 'React.memo performs what type of comparison?', options: ['Deep equality','Shallow props comparison','DOM diff','Reference only'], a: 1 },
  ],
  apis: [
    { q: 'What is the main advantage of GraphQL over REST?', options: ['Faster HTTP','No need for a server','Client selects exact data needed','Built-in caching'], a: 2 },
    { q: 'Which header is standard for JWT bearer tokens?', options: ['X-Auth-Token','Cookie','Authorization: Bearer','API-Key'], a: 2 },
    { q: 'What is the common REST URL pattern for updating a resource partially?', options: ['PUT /items','PATCH /items/:id','POST /items/update','DELETE /items/:id'], a: 1 },
  ],
  security: [
    { q: 'Which middleware secures HTTP headers in Express?', options: ['cors','helmet','morgan','compression'], a: 1 },
    { q: 'Where should JWTs be stored to avoid XSS?', options: ['localStorage','sessionStorage','httpOnly cookie',' Redux store'], a: 2 },
    { q: 'What is the purpose of bcrypt salt rounds?', options: ['Encrypt passwords','Hash with adjustable cost factor','Compress data','Generate JWTs'], a: 1 },
  ],
  performance: [
    { q: 'Which database is commonly used as a cache layer in MERN?', options: ['SQLite','PostgreSQL','Redis','MongoDB'], a: 2 },
    { q: 'What does React.lazy enable?', options: ['Faster rendering','Code splitting by component','Server-side rendering','State persistence'], a: 1 },
    { q: 'Which MongoDB technique returns data from the index only?', options: ['Aggregation','Projection','Covering Index','Sharding'], a: 2 },
  ],
  system: [
    { q: 'When should you choose microservices over monolith?', options: ['MVP phase','Small team','Large scale & multiple teams','Single database'], a: 2 },
    { q: 'What pattern reduces N+1 queries in GraphQL?', options: ['Redis','DataLoader','Sharding','Replication'], a: 1 },
    { q: 'Which is NOT a scaling strategy for MongoDB?', options: ['Indexing','Vertical scaling','Sharding','REST versioning'], a: 3 },
  ],
  deployment: [
    { q: 'What is the benefit of a multi-stage Docker build?', options: ['More layers','Smaller final image','Slower deploy','No caching'], a: 1 },
    { q: 'Which file automates GitHub build and test steps?', options: ['Dockerfile','docker-compose.yml','GitHub Actions workflow','nginx.conf'], a: 2 },
    { q: 'What should happen on SIGTERM for graceful shutdown?', options: ['Crash immediately','Ignore signal','Close DB connections and finish requests','Restart immediately'], a: 2 },
  ],
  responsive: [
    { q: 'What is the Tailwind mobile-first breakpoint prefix?', options: ['xl:','lg:','md:','sm:'], a: 3 },
    { q: 'Which utility creates a responsive grid with 1 column on mobile and 3 on desktop?', options: ['grid-cols-3','grid grid-cols-1 lg:grid-cols-3','flex-col lg:flex-row','columns-3'], a: 1 },
    { q: 'What is the minimum recommended touch target size?', options: ['24×24px','36×36px','44×44px','64×64px'], a: 2 },
  ],
  tools: [
    { q: 'What does dotenv do?', options: ['Compiles code','Loads env vars into process.env','Runs tests','Minifies JS'], a: 1 },
    { q: 'Which tool is used for API testing in MERN workflows?', options: ['Webpack','Postman','Babel','Nodemon'], a: 1 },
    { q: 'What is the purpose of ESLint + Prettier?', options: ['Deploy apps','Format and lint code','Compile CSS','Bundle modules'], a: 1 },
  ],
  html: [
    { q: 'Which element is the root of an HTML document?', options: ['body','head','html','doctype'], a: 2 },
    { q: 'What is the purpose of the alt attribute on images?', options: ['Tooltip','Accessibility text','Caption','SEO keyword'], a: 1 },
    { q: 'Which input type is used for email validation?', options: ['text','url','email','tel'], a: 2 },
  ],
  css: [
    { q: 'What does box-sizing: border-box do?', options: ['Adds border to content','Includes padding/border in width','Removes margin','Changes display'], a: 1 },
    { q: 'Which CSS property creates a stacking context?', options: ['opacity','position','z-index','All of these'], a: 3 },
    { q: 'What is the specificity of an ID selector?', options: ['0,0,1','0,1,0','1,0,0','0,0,0'], a: 1 },
  ],
};

let currentQuiz = null;
let currentQIndex = 0;
let currentAnswers = [];

function openQuiz(topic) {
  const quiz = quizzes[topic];
  if (!quiz) return;
  currentQuiz = quiz;
  currentQIndex = 0;
  currentAnswers = [];
  document.getElementById('quizTitle').textContent = topic.charAt(0).toUpperCase() + topic.slice(1) + ' Quiz';
  document.getElementById('quizModal').classList.remove('hidden');
  renderQuizQuestion();
}

function closeQuiz() {
  document.getElementById('quizModal').classList.add('hidden');
  currentQuiz = null;
}

function renderQuizQuestion() {
  const q = currentQuiz[currentQIndex];
  const body = document.getElementById('quizBody');
  document.getElementById('quizProgress').textContent = `Question ${currentQIndex + 1} of ${currentQuiz.length}`;
  const btn = document.getElementById('quizNextBtn');
  if (currentQIndex === currentQuiz.length - 1) btn.textContent = 'Finish';
  else btn.textContent = 'Next';

  body.innerHTML = `
    <div class="text-lg font-medium text-white mb-6">${q.q}</div>
    <div class="space-y-3">
      ${q.options.map((opt, i) => `
        <button onclick="selectQuizOption(${i}, this)" class="quiz-option w-full text-left p-4 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 text-sm transition flex items-center gap-3">
          <span class="w-6 h-6 rounded-full border border-slate-600 flex items-center justify-center text-xs font-bold shrink-0">${String.fromCharCode(65+i)}</span>
          <span>${opt}</span>
        </button>
      `).join('')}
    </div>
    <div id="quizFeedback" class="mt-4 text-sm font-medium hidden"></div>
  `;
  btn.disabled = true;
  btn.classList.add('opacity-50','cursor-not-allowed');
}

function selectQuizOption(idx, btn) {
  const q = currentQuiz[currentQIndex];
  const all = btn.parentElement.querySelectorAll('.quiz-option');
  all.forEach(b => { b.disabled = true; b.classList.remove('selected'); });
  btn.classList.add('selected');
  currentAnswers[currentQIndex] = idx;

  const feedback = document.getElementById('quizFeedback');
  feedback.classList.remove('hidden');
  if (idx === q.a) {
    btn.classList.add('correct');
    feedback.textContent = '✅ Correct!';
    feedback.className = 'mt-4 text-sm font-medium text-green-400';
  } else {
    btn.classList.add('wrong');
    all[q.a].classList.add('correct');
    feedback.textContent = `❌ Wrong! The correct answer is ${String.fromCharCode(65+q.a)}.`;
    feedback.className = 'mt-4 text-sm font-medium text-red-400';
  }

  const nextBtn = document.getElementById('quizNextBtn');
  nextBtn.disabled = false;
  nextBtn.classList.remove('opacity-50','cursor-not-allowed');
}

function nextQuizQuestion() {
  if (currentQIndex < currentQuiz.length - 1) {
    currentQIndex++;
    renderQuizQuestion();
  } else {
    const correct = currentQuiz.reduce((acc, q, i) => acc + (currentAnswers[i] === q.a ? 1 : 0), 0);
    const body = document.getElementById('quizBody');
    body.innerHTML = `
      <div class="text-center py-8">
        <div class="text-4xl mb-4">🎉</div>
        <div class="text-xl font-bold text-white mb-2">Quiz Complete!</div>
        <div class="text-slate-400">You got ${correct} out of ${currentQuiz.length} correct.</div>
      </div>
    `;
    document.getElementById('quizNextBtn').textContent = 'Close';
    document.getElementById('quizNextBtn').onclick = () => { closeQuiz(); document.getElementById('quizNextBtn').onclick = nextQuizQuestion; };
    document.getElementById('quizProgress').textContent = 'Done';
  }
}

/* Mobile Menu */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('hidden');
}

/* Progress Bar & Active Nav */
function onScroll() {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('progressBar').style.width = scrolled + '%';

  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (winScroll >= sectionTop - 120) current = section.getAttribute('id');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('bg-slate-800', 'text-white');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('bg-slate-800', 'text-white');
    }
  });
}

/* Intersection Observer for animations */
function setupObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section').forEach(sec => observer.observe(sec));
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  renderRoadmap();
  renderGlossary();
  window.addEventListener('scroll', onScroll);
  setupObserver();

  // Inject quiz buttons for sections that don't have one in the static HTML
  const injectQuizBtn = (sectionId, topic) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const container = section.querySelector('.max-w-7xl');
    if (!container) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'mt-8 flex justify-end';
    wrapper.innerHTML = `<button onclick="openQuiz('${topic}')" class="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition">🧠 Take Quiz</button>`;
    container.appendChild(wrapper);
  };
  injectQuizBtn('responsive', 'responsive');
  injectQuizBtn('tools', 'tools');
});
