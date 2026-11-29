/* =========================================================
   CTU MAIN CAMPUS ENROLLMENT SYSTEM
   Single-file demo application. Data persists in this
   browser via localStorage under key "ctu_ems_v1".
   ========================================================= */

const STORE_KEY = 'ctu_ems_v1';
const SCHOOL_YEAR = '2026-2027';
const CURRENT_SEM = '1st Semester';

function uid(prefix){
  return prefix + '_' + Math.random().toString(36).slice(2,8) + Date.now().toString(36).slice(-4);
}
function nowISO(){ return new Date().toISOString(); }
function fmtDate(iso){
  if(!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'}) + ' ' +
         d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
}
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function seedData(){
  const programs = [
    {id:'prog_bsit', code:'BSIT', name:'Bachelor of Science in Information Technology'},
    {id:'prog_bscpe', code:'BSCpE', name:'Bachelor of Science in Computer Engineering'},
    {id:'prog_bsce', code:'BSCE', name:'Bachelor of Science in Civil Engineering'},
    {id:'prog_bsee', code:'BSEE', name:'Bachelor of Science in Electrical Engineering'},
    {id:'prog_bsme', code:'BSME', name:'Bachelor of Science in Mechanical Engineering'},
    {id:'prog_bshm', code:'BSHM', name:'Bachelor of Science in Hospitality Management'},
    {id:'prog_bsarch', code:'BSArch', name:'Bachelor of Science in Architecture'},
    {id:'prog_beed', code:'BEEd', name:'Bachelor of Elementary Education'}
  ];

  function c(code,title,units,program,year,sem,sched,room,slots){
    return {id:uid('crs'),code,title,units,program,yearLevel:year,semester:sem,schedule:sched,room,slots,enrolledIds:[]};
  }

  const courses = [
    c('IT101','Introduction to Computing',3,'BSIT',1,'1st','MWF 7:30-8:30AM','ICT Lab 1',35),
    c('CC101','Computer Programming 1',3,'BSIT',1,'1st','TTH 9:00-11:00AM','ICT Lab 2',35),
    c('GE1','Purposive Communication',3,'BSIT',1,'1st','MWF 9:00-10:00AM','Rm 201',40),
    c('PE1','Physical Fitness',2,'BSIT',1,'1st','SAT 7:00-9:00AM','Gymnasium',40),
    c('NSTP1','National Service Training Program 1',3,'BSIT',1,'1st','SAT 9:00-12:00NN','Rm 105',40),

    c('CPE101','Engineering Drawing',3,'BSCpE',1,'1st','MWF 8:00-9:30AM','Drafting Rm',30),
    c('CC101B','Computer Programming 1',3,'BSCpE',1,'1st','TTH 9:00-11:00AM','ICT Lab 2',30),
    c('MATH101','Calculus 1',5,'BSCpE',1,'1st','MTWHF 1:00-2:00PM','Rm 301',35),
    c('GE1B','Purposive Communication',3,'BSCpE',1,'1st','MWF 9:00-10:00AM','Rm 201',35),

    c('CE101','Engineering Orientation',1,'BSCE',1,'1st','F 10:00-11:00AM','Rm 110',35),
    c('MATH101C','Calculus 1',5,'BSCE',1,'1st','MTWHF 1:00-2:00PM','Rm 302',35),
    c('CHEM101','Chemistry for Engineers',4,'BSCE',1,'1st','TTH 1:00-3:00PM','Sci Lab 1',35),

    c('EE101','DC Circuits',3,'BSEE',1,'1st','MWF 10:00-11:30AM','EE Lab',30),
    c('MATH101E','Calculus 1',5,'BSEE',1,'1st','MTWHF 1:00-2:00PM','Rm 303',30),

    c('ME101','Engineering Mechanics (Statics)',3,'BSME',1,'1st','TTH 8:00-9:30AM','Rm 210',30),
    c('MATH101M','Calculus 1',5,'BSME',1,'1st','MTWHF 1:00-2:00PM','Rm 304',30),

    c('HM101','Introduction to Hospitality Management',3,'BSHM',1,'1st','MWF 8:00-9:00AM','Rm 401',40),
    c('HM102','Culinary Fundamentals',3,'BSHM',1,'1st','TTH 1:00-4:00PM','Culinary Lab',35),

    c('ARC101','Architectural Design 1',5,'BSArch',1,'1st','TTH 8:00-12:00NN','Design Studio',25),

    c('ED101','The Child and Adolescent Learner',3,'BEEd',1,'1st','MWF 9:00-10:00AM','Rm 150',40),
    c('ED102','The Teaching Profession',3,'BEEd',1,'1st','TTH 10:00-11:30AM','Rm 151',40),

    c('IT201','Data Structures and Algorithms',3,'BSIT',2,'1st','MWF 10:00-11:30AM','ICT Lab 1',35),
    c('IT202','Networking 1',3,'BSIT',2,'1st','TTH 1:00-3:00PM','ICT Lab 3',35),
    c('GE5','Life and Works of Rizal',3,'BSIT',2,'1st','MWF 1:00-2:00PM','Rm 205',40)
  ];

  const admin = {
    id:'usr_admin', role:'admin', username:'admin', password:'Admin@CTU2026',
    name:'System Administrator', position:'Registrar / System Admin',
    createdAt: nowISO()
  };

  const demoStudent = {
    id:'usr_demo', role:'student', username:'jdelacruz', password:'Student@123',
    name:'Juan Dela Cruz', studentNo:'21-1045-112', program:'BSIT', yearLevel:1,
    gender:'Male', birthdate:'2004-03-12', contact:'0917-555-0134',
    address:'Barangay Guadalupe, Cebu City', status:'active', createdAt: nowISO()
  };

  const announcements = [
    {id:uid('ann'), title:`Enrollment for AY ${SCHOOL_YEAR} ${CURRENT_SEM} is now OPEN`,
     body:'All continuing and new students may now log in to submit their enrollment for the upcoming semester. Please settle any outstanding requirements with your college department before submitting your subjects.',
     date: nowISO()},
    {id:uid('ann'), title:'Payment of Fees',
     body:'Students with approved enrollment are advised to proceed to the Cashier\'s Office or pay via the University\'s accredited payment channels within 5 working days of approval.',
     date: nowISO()}
  ];

  return {
    users:[admin, demoStudent],
    programs, courses,
    enrollments: [],
    announcements,
    activity: [{id:uid('act'), text:'System initialized', date: nowISO()}]
  };
}

let DB = DataStore.getInstance().data; // Singleton-backed database
let session = null; // {id, role, username, name}
let ui = { adminTab:'dashboard', studentTab:'dashboard', loginTab:'student', sidebarOpen:false,
           studentFilter:{q:'', program:'', status:''}, courseFilter:{q:'', program:'', year:''} };

function logActivity(text){
  DB.activity.unshift({id:uid('act'), text, date: nowISO()});
  DB.activity = DB.activity.slice(0,40);
}
function persist(){ DataStore.getInstance().save(); }

/* ---------- Toast ---------- */
function toast(msg, isErr){
  const old = document.querySelector('.toast');
  if(old) old.remove();
  const t = document.createElement('div');
  t.className = 'toast' + (isErr ? ' err' : '');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=>{ t.remove(); }, 3200);
}

/* ---------- Modal ---------- */
function openModal(innerHtml, wide){
  closeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modalOverlay';
  overlay.onclick = (e)=>{ if(e.target === overlay) closeModal(); };
  overlay.innerHTML = `<div class="modal ${wide?'wide':''}">${innerHtml}</div>`;
  document.body.appendChild(overlay);
}
function closeModal(){
  const el = document.getElementById('modalOverlay');
  if(el) el.remove();
}

/* ---------- Icons (inline SVG, stroke-based) ---------- */
function icon(name){
  const paths = {
    dashboard:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    students:'<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    courses:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    programs:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    enroll:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    announce:'<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11 14v4a2 2 0 0 0 4 0v-3"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.31.22.65.22 1a1.65 1.65 0 0 0 1.38.82V11a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
    plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
    edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash:'<path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    check:'<path d="M20 6L9 17l-5-5"/>',
    x:'<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
    eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    print:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    key:'<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
    user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/>',
    menu:'<path d="M3 12h18"/><path d="M3 6h18"/><path d="M3 18h18"/>'
  };
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name]||''}</svg>`;
}

/* =========================================================
   ROUTER
   ========================================================= */
function render(){
  const app = document.getElementById('app');
  if(!session){
    app.innerHTML = renderLogin();
  } else if(session.role === 'admin'){
    app.innerHTML = renderAdminShell();
  } else {
    app.innerHTML = renderStudentShell();
  }
}

/* =========================================================
   LOGIN / REGISTER VIEW
   ========================================================= */
function renderLogin(){
  const tab = ui.loginTab;
  return `
  <div class="notice-page">
    <div class="notice-sheet">
      <div class="notice-masthead">
        <div class="notice-mark">
          <svg width="58" height="58" viewBox="0 0 58 58" fill="none">
            <circle cx="29" cy="29" r="26" stroke="currentColor" stroke-width="1.4"/>
            <circle cx="29" cy="29" r="20.5" stroke="currentColor" stroke-width="1"/>
            ${Array.from({length:24}).map((_,i)=>{
              const a = (i/24)*2*Math.PI, x1=29+24.5*Math.cos(a), y1=29+24.5*Math.sin(a), x2=29+27*Math.cos(a), y2=29+27*Math.sin(a);
              return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-width="1"/>`;
            }).join('')}
            <text x="29" y="34" text-anchor="middle" font-family="Georgia, 'Iowan Old Style', serif" font-size="14" fill="currentColor">CTU</text>
          </svg>
        </div>
        <div class="notice-heading">
          <div class="inst">Cebu Technological University</div>
          <div class="dept">Main Campus &nbsp;|&nbsp; Office of the University Registrar</div>
        </div>
        <div class="notice-term">
          Academic Year <strong>${SCHOOL_YEAR}</strong><br>
          <strong>${CURRENT_SEM}</strong>
        </div>
      </div>
      <div class="notice-rule"></div>
      <div class="notice-body">
        <div class="notice-column">
          <div class="docket-no">Enrollment Docket No. ${SCHOOL_YEAR.replace('-','')}&ndash;1S</div>
          <h1>Notice of Enrollment</h1>
          <p class="notice-lede">Students of the Main Campus enroll each semester through this portal. The registrar's office uses the same system to open programs, post subject offerings, and act on enrollment requests.</p>
          <ul class="notice-list">
            <li><b>Returning students</b> Log in below to submit your enrollment for the term.</li>
            <li><b>New students</b> Register an account first, then enroll.</li>
            <li><b>Registrar staff</b> Use the Admin tab to manage the term.</li>
          </ul>
          <button type="button" class="notice-reset" onclick="hardResetFromLogin()">Trouble logging in? Reset local data</button>
        </div>
        <div class="docket-card">
          <div class="docket-stamp">Official Portal</div>
          <div class="tabs">
            <button class="tab ${tab==='student'?'active':''}" onclick="ui.loginTab='student';render()">Student</button>
            <button class="tab ${tab==='register'?'active':''}" onclick="ui.loginTab='register';render()">Register</button>
            <button class="tab ${tab==='admin'?'active':''}" onclick="ui.loginTab='admin';render()">Admin</button>
          </div>
          ${tab==='student' ? renderStudentLoginForm() : ''}
          ${tab==='admin' ? renderAdminLoginForm() : ''}
          ${tab==='register' ? renderRegisterForm() : ''}
        </div>
      </div>
      <div class="notice-footer">
        <div>M. J. Cuenco Avenue corner R. Palma Street, Cebu City, 6000 Cebu, Philippines</div>
        <div>Issued for enrollment purposes only</div>
      </div>
    </div>
  </div>`;
}

function renderStudentLoginForm(){
  return `
    <h2>Welcome back</h2>
    <div class="sub">Log in to view or submit your enrollment.</div>
    <div id="loginMsg"></div>
    <form onsubmit="return handleLogin(event,'student')">
      <div class="field">
        <label>Username</label>
        <input type="text" id="s_username" placeholder="e.g. jdelacruz" required>
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" id="s_password" placeholder="Enter your password" required>
      </div>
      <button class="btn btn-primary btn-block" type="submit">Log In</button>
    </form>
    <div class="demo-box">Demo student account &mdash; username: <strong>jdelacruz</strong>, password: <strong>Student@123</strong></div>
  `;
}
function renderAdminLoginForm(){
  return `
    <h2>Administrator Access</h2>
    <div class="sub">For registrar staff and system administrators only.</div>
    <div id="loginMsg"></div>
    <form onsubmit="return handleLogin(event,'admin')">
      <div class="field">
        <label>Admin Username</label>
        <input type="text" id="a_username" placeholder="admin" required>
      </div>
      <div class="field">
        <label>Password</label>
        <div style="position:relative;">
          <input type="password" id="a_password" placeholder="Enter admin password" required style="padding-right:70px;">
          <button type="button" onclick="togglePw('a_password',this)" style="position:absolute;right:6px;top:6px;background:none;border:none;font-size:12px;font-weight:700;color:var(--green-700);padding:5px 6px;">SHOW</button>
        </div>
      </div>
      <button class="btn btn-gold btn-block" type="submit">Log In as Admin</button>
    </form>
    <div class="demo-box">
      Default admin login &mdash; username: <strong>admin</strong>, password: <strong>Admin@CTU2026</strong>
      <div style="margin-top:8px;"><button type="button" class="btn btn-outline btn-sm" onclick="fillAdminDemo()">Autofill these credentials</button></div>
    </div>
  `;
}
function togglePw(id, btn){
  const el = document.getElementById(id);
  if(el.type === 'password'){ el.type = 'text'; btn.textContent = 'HIDE'; }
  else { el.type = 'password'; btn.textContent = 'SHOW'; }
}
function fillAdminDemo(){
  document.getElementById('a_username').value = 'admin';
  document.getElementById('a_password').value = 'Admin@CTU2026';
}
function renderRegisterForm(){
  const progOpts = DB.programs.map(p=>`<option value="${p.code}">${p.code} &mdash; ${esc(p.name)}</option>`).join('');
  return `
    <h2>Create Student Account</h2>
    <div class="sub">Register once, then log in each semester to enroll.</div>
    <div id="loginMsg"></div>
    <form onsubmit="return handleRegister(event)">
      <div class="field"><label>Full Name</label><input type="text" id="r_name" placeholder="Juan Dela Cruz" required></div>
      <div class="row2">
        <div class="field"><label>Program</label>
          <select id="r_program" required><option value="">Select program</option>${progOpts}</select>
        </div>
        <div class="field"><label>Year Level</label>
          <select id="r_year" required>
            <option value="1">1st Year</option><option value="2">2nd Year</option>
            <option value="3">3rd Year</option><option value="4">4th Year</option>
          </select>
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>Username</label><input type="text" id="r_username" placeholder="Choose a username" required></div>
        <div class="field"><label>Contact No.</label><input type="text" id="r_contact" placeholder="09xx-xxx-xxxx" required></div>
      </div>
      <div class="field"><label>Password</label><input type="password" id="r_password" placeholder="Create a password (min 6 characters)" required minlength="6"></div>
      <button class="btn btn-primary btn-block" type="submit">Create Account</button>
    </form>
  `;
}

function hardResetFromLogin(){
  if(!confirm('This clears any saved enrollment data in this browser and restores the default demo data (including the admin account). Continue?')) return;
  try{ localStorage.removeItem(STORE_KEY); }catch(e){}
  DB = DataStore.getInstance().reset();
  toast('Local data reset. You can now log in with the default admin account.');
  render();
}

function loginMsg(text, isErr){
  const el = document.getElementById('loginMsg');
  if(el) el.innerHTML = `<div class="msg ${isErr?'msg-error':'msg-success'}">${esc(text)}</div>`;
}

function handleLogin(e, role){
  e.preventDefault();
  const uField = role==='admin' ? 'a_username' : 's_username';
  const pField = role==='admin' ? 'a_password' : 's_password';
  const username = document.getElementById(uField).value.trim();
  const password = document.getElementById(pField).value.trim();
  const user = DB.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.role === role);
  if(!user){ loginMsg('No matching account found.', true); return false; }
  if(user.password !== password){ loginMsg('Incorrect password.', true); return false; }
  if(user.role === 'student' && user.status === 'inactive'){
    loginMsg('This account has been deactivated. Please contact the registrar.', true); return false;
  }
  session = {id:user.id, role:user.role, username:user.username, name:user.name};
  ui.adminTab = 'dashboard'; ui.studentTab = 'dashboard';
  logActivity(`${user.role==='admin'?'Admin':'Student'} "${user.name}" logged in.`);
  persist();
  render();
  return false;
}

function handleRegister(e){
  e.preventDefault();
  const name = document.getElementById('r_name').value.trim();
  const program = document.getElementById('r_program').value;
  const year = parseInt(document.getElementById('r_year').value,10);
  const username = document.getElementById('r_username').value.trim();
  const contact = document.getElementById('r_contact').value.trim();
  const password = document.getElementById('r_password').value;

  if(DB.users.some(u => u.username.toLowerCase() === username.toLowerCase())){
    loginMsg('That username is already taken. Please choose another.', true); return false;
  }
  const newUser = EntityFactory.create('student', {username, password, name, program, yearLevel: year, contact});
  DB.users.push(newUser);
  logActivity(`New student account created: ${name} (${newUser.studentNo}).`);
  persist();
  ui.loginTab = 'student';
  render();
  setTimeout(()=> loginMsg(`Account created! Your Student No. is ${newUser.studentNo}. You may now log in.`, false), 0);
  return false;
}

function genStudentNo(){
  const yr = new Date().getFullYear().toString().slice(-2);
  const seq = (DB.users.filter(u=>u.role==='student').length + 1).toString().padStart(4,'0');
  return `${yr}-${seq}-${Math.floor(100+Math.random()*899)}`;
}

function handleLogout(){
  logActivity(`${session.role==='admin'?'Admin':'Student'} "${session.name}" logged out.`);
  persist();
  session = null;
  render();
}

/* =========================================================
   STUDENT SHELL
   ========================================================= */
function getStudent(){ return DB.users.find(u=>u.id===session.id); }
function studentEnrollments(studentId){
  return DB.enrollments.filter(e=>e.studentId===studentId).sort((a,b)=> new Date(b.dateSubmitted)-new Date(a.dateSubmitted));
}
function currentEnrollment(studentId){
  return DB.enrollments.find(e=>e.studentId===studentId && e.schoolYear===SCHOOL_YEAR && e.semester===CURRENT_SEM
    && (e.status==='pending' || e.status==='approved'));
}

function renderStudentShell(){
  const s = getStudent();
  const tabs = [
    ['dashboard','Dashboard'],['enroll','Enroll'],['myenrollment','My Enrollment'],['profile','Profile']
  ];
  return `
  <div class="stu-topbar">
    <div class="brand">
      <div class="mark">CTU</div>
      <div>
        <div class="name">Cebu Technological University &mdash; Main Campus</div>
        <div style="font-size:11.5px;color:#B9CFC0;">Student Portal &middot; AY ${SCHOOL_YEAR}</div>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:14px;">
      <div style="text-align:right;">
        <div style="font-size:13px;font-weight:700;">${esc(s.name)}</div>
        <div style="font-size:11.5px;color:#B9CFC0;">${esc(s.studentNo)} &middot; ${esc(s.program)}-${s.yearLevel}</div>
      </div>
      <button class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,.3);" onclick="handleLogout()">${icon('logout')} Log Out</button>
    </div>
  </div>
  <div class="stu-tabs">
    ${tabs.map(([k,l])=>`<button class="stu-tab ${ui.studentTab===k?'active':''}" onclick="ui.studentTab='${k}';render()">${esc(l)}</button>`).join('')}
  </div>
  <div class="content" style="max-width:1000px;margin:0 auto;">
    ${ui.studentTab==='dashboard' ? renderStudentDashboard(s) : ''}
    ${ui.studentTab==='enroll' ? renderStudentEnroll(s) : ''}
    ${ui.studentTab==='myenrollment' ? renderStudentMyEnrollment(s) : ''}
    ${ui.studentTab==='profile' ? renderStudentProfile(s) : ''}
  </div>`;
}

function renderStudentDashboard(s){
  const enr = currentEnrollment(s.id);
  const history = studentEnrollments(s.id);
  return `
    <h2 style="margin-bottom:4px;">Welcome, ${esc(s.name.split(' ')[0])}</h2>
    <p>Here's an overview of your enrollment status for AY ${SCHOOL_YEAR}.</p>

    <div class="cardgrid" style="grid-template-columns:repeat(3,1fr);">
      <div class="stat">
        <div class="accent"></div>
        <div class="n">${s.program}-${s.yearLevel}</div>
        <div class="l">PROGRAM &amp; YEAR LEVEL</div>
      </div>
      <div class="stat">
        <div class="accent"></div>
        <div class="n">${enr ? badgeHtml(enr.status) : '<span class="badge" style="background:#EEE;color:#777;">Not Enrolled</span>'}</div>
        <div class="l">${CURRENT_SEM.toUpperCase()} STATUS</div>
      </div>
      <div class="stat">
        <div class="accent"></div>
        <div class="n">${history.length}</div>
        <div class="l">TOTAL ENROLLMENT RECORDS</div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Announcements</h3></div>
      ${DB.announcements.length===0 ? `<div class="empty"><div class="big">📭</div>No announcements yet.</div>` :
        DB.announcements.slice(0,4).map(a=>`
          <div style="padding:12px 0;border-bottom:1px solid var(--line);">
            <div style="font-weight:700;font-size:14px;color:var(--green-900);">${esc(a.title)}</div>
            <div style="font-size:13px;color:var(--muted);margin:4px 0;">${esc(a.body)}</div>
            <div style="font-size:11.5px;color:#93A199;">${fmtDate(a.date)}</div>
          </div>`).join('')
      }
    </div>

    ${!enr ? `<div class="card" style="background:var(--gold-100);border-color:var(--gold-400);">
      <h3 style="margin-bottom:6px;">You have not enrolled yet for ${CURRENT_SEM}</h3>
      <p style="margin-bottom:14px;">Go to the Enroll tab to select your subjects and submit for registrar approval.</p>
      <button class="btn btn-gold" onclick="ui.studentTab='enroll';render()">${icon('enroll')} Enroll Now</button>
    </div>` : ''}
  `;
}

function badgeHtml(status){
  const map = {pending:'Pending Approval', approved:'Approved', rejected:'Rejected'};
  return `<span class="badge badge-${status}" style="font-size:13px;">${map[status]||status}</span>`;
}

function renderStudentEnroll(s){
  const existing = currentEnrollment(s.id);
  if(existing){
    return `
      <h2>Enroll &mdash; ${CURRENT_SEM}, AY ${SCHOOL_YEAR}</h2>
      <div class="card">
        <p style="margin-bottom:14px;">You already have an enrollment record for this semester with status ${badgeHtml(existing.status)}.</p>
        ${existing.status==='rejected' ? `<button class="btn btn-primary" onclick="cancelRejectedAndRetry('${existing.id}')">Submit a New Enrollment</button>` :
          `<button class="btn btn-outline" onclick="ui.studentTab='myenrollment';render()">View Details</button>`}
      </div>`;
  }

  const available = DB.courses.filter(c => c.program===s.program && c.yearLevel===s.yearLevel && c.semester==='1st');
  if(available.length===0){
    return `<h2>Enroll &mdash; ${CURRENT_SEM}, AY ${SCHOOL_YEAR}</h2>
      <div class="card empty"><div class="big">📚</div>No subject offerings found yet for ${s.program} Year ${s.yearLevel}.<br>Please check back later or contact the registrar.</div>`;
  }

  return `
    <h2>Enroll &mdash; ${CURRENT_SEM}, AY ${SCHOOL_YEAR}</h2>
    <p>Select the subjects offered for <strong>${s.program} &mdash; Year ${s.yearLevel}</strong>. Your request will be sent to the registrar for approval.</p>
    <form id="enrollForm" onsubmit="return submitEnrollment(event)">
      <div class="card">
        <div class="card-head"><h3>Available Subjects</h3><span id="unitsTotal" style="font-size:13px;font-weight:700;color:var(--green-800);">0 units selected</span></div>
        ${available.map(c => {
          const takenSlots = c.enrolledIds.length;
          const full = takenSlots >= c.slots;
          return `
          <div class="course-pick">
            <label>
              <input type="checkbox" name="course" value="${c.id}" data-units="${c.units}" ${full?'disabled':''} onchange="updateUnitsTotal()">
              <div>
                <div><strong>${esc(c.code)}</strong> &mdash; ${esc(c.title)} ${full?'<span class="full-tag">FULL</span>':''}</div>
                <div class="meta">${c.units} units &middot; ${esc(c.schedule)} &middot; ${esc(c.room)} &middot; ${c.slots - takenSlots} slot(s) left</div>
              </div>
            </label>
          </div>`;
        }).join('')}
      </div>
      <button class="btn btn-primary" type="submit">${icon('enroll')} Submit Enrollment</button>
    </form>
  `;
}

function updateUnitsTotal(){
  const boxes = document.querySelectorAll('input[name=course]:checked');
  let total = 0;
  boxes.forEach(b => total += parseInt(b.dataset.units,10));
  const el = document.getElementById('unitsTotal');
  if(el) el.textContent = `${total} unit${total===1?'':'s'} selected`;
}

function submitEnrollment(e){
  e.preventDefault();
  const boxes = Array.from(document.querySelectorAll('input[name=course]:checked'));
  if(boxes.length===0){ toast('Please select at least one subject.', true); return false; }
  const s = getStudent();
  const courseIds = boxes.map(b=>b.value);
  const totalUnits = boxes.reduce((sum,b)=> sum + parseInt(b.dataset.units,10), 0);

  const enr = EntityFactory.create('enrollment', {studentId: s.id, courseIds, totalUnits});
  DB.enrollments.push(enr);
  courseIds.forEach(cid => {
    const c = DB.courses.find(x=>x.id===cid);
    if(c && !c.enrolledIds.includes(s.id)) c.enrolledIds.push(s.id);
  });
  logActivity(`${s.name} submitted an enrollment request (${courseIds.length} subjects, ${totalUnits} units).`);
  persist();
  ui.studentTab = 'myenrollment';
  render();
  toast('Enrollment submitted! Awaiting registrar approval.');
  return false;
}

function cancelRejectedAndRetry(enrId){
  // Free up slots reserved by the rejected record (already freed on reject, but safe-guard) and remove it
  DB.enrollments = DB.enrollments.filter(e=>e.id!==enrId);
  persist();
  render();
}

function renderStudentMyEnrollment(s){
  const history = studentEnrollments(s.id);
  if(history.length===0){
    return `<h2>My Enrollment</h2><div class="card empty"><div class="big">🗂️</div>No enrollment records yet.<br><br>
      <button class="btn btn-primary" onclick="ui.studentTab='enroll';render()">Go to Enroll</button></div>`;
  }
  return `
    <h2>My Enrollment</h2>
    ${history.map(enr => {
      const courses = DB.courses.filter(c=>enr.courseIds.includes(c.id));
      return `
      <div class="card">
        <div class="card-head">
          <div>
            <h3>${enr.schoolYear} &mdash; ${enr.semester}</h3>
            <div style="font-size:12.5px;color:var(--muted);">Submitted ${fmtDate(enr.dateSubmitted)}</div>
          </div>
          <div style="text-align:right;">
            ${badgeHtml(enr.status)}
            <div style="font-size:12.5px;color:var(--muted);margin-top:4px;">${enr.totalUnits} units</div>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Subject</th><th>Units</th><th>Schedule</th><th>Room</th></tr></thead>
            <tbody>
              ${courses.map(c=>`<tr><td>${esc(c.code)}</td><td>${esc(c.title)}</td><td>${c.units}</td><td>${esc(c.schedule)}</td><td>${esc(c.room)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${enr.remarks ? `<p style="margin-top:12px;"><strong>Registrar remarks:</strong> ${esc(enr.remarks)}</p>` : ''}
        ${enr.status==='approved' ? `<button class="btn btn-outline btn-sm no-print" style="margin-top:12px;" onclick="printCOR('${enr.id}')">${icon('print')} Print Certificate of Registration</button>` : ''}
      </div>`;
    }).join('')}
  `;
}

function printCOR(enrId){
  const enr = DB.enrollments.find(e=>e.id===enrId);
  const s = DB.users.find(u=>u.id===enr.studentId);
  const courses = DB.courses.filter(c=>enr.courseIds.includes(c.id));
  const w = window.open('', '_blank');
  w.document.write(`
    <html><head><title>Certificate of Registration</title>
    <style>
      body{font-family:Georgia,serif;padding:40px;color:#1B231F;}
      h1{font-size:20px;margin-bottom:2px;} h2{font-size:15px;font-weight:normal;color:#555;margin-top:0;}
      table{width:100%;border-collapse:collapse;margin-top:20px;} th,td{border:1px solid #999;padding:8px;font-size:13px;text-align:left;}
      .hdr{text-align:center;margin-bottom:20px;border-bottom:2px solid #0B3324;padding-bottom:12px;}
      .meta{margin:16px 0;font-size:13px;} .meta div{margin-bottom:4px;}
    </style></head><body>
    <div class="hdr">
      <h1>CEBU TECHNOLOGICAL UNIVERSITY &mdash; MAIN CAMPUS</h1>
      <h2>Certificate of Registration &mdash; AY ${enr.schoolYear}, ${enr.semester}</h2>
    </div>
    <div class="meta">
      <div><strong>Student Name:</strong> ${esc(s.name)}</div>
      <div><strong>Student No.:</strong> ${esc(s.studentNo)}</div>
      <div><strong>Program / Year Level:</strong> ${esc(s.program)} &mdash; Year ${s.yearLevel}</div>
      <div><strong>Status:</strong> ${enr.status.toUpperCase()}</div>
    </div>
    <table><thead><tr><th>Code</th><th>Subject</th><th>Units</th><th>Schedule</th><th>Room</th></tr></thead>
    <tbody>${courses.map(c=>`<tr><td>${esc(c.code)}</td><td>${esc(c.title)}</td><td>${c.units}</td><td>${esc(c.schedule)}</td><td>${esc(c.room)}</td></tr>`).join('')}</tbody>
    </table>
    <p style="margin-top:16px;font-size:13px;"><strong>Total Units: ${enr.totalUnits}</strong></p>
    <script>window.onload=()=>window.print();<\/script>
    </body></html>`);
  w.document.close();
}

function renderStudentProfile(s){
  return `
    <h2>My Profile</h2>
    <div class="card" style="max-width:560px;">
      <div id="profMsg"></div>
      <form onsubmit="return saveProfile(event)">
        <div class="row2">
          <div class="field"><label>Full Name</label><input type="text" value="${esc(s.name)}" disabled></div>
          <div class="field"><label>Student No.</label><input type="text" value="${esc(s.studentNo)}" disabled></div>
        </div>
        <div class="row2">
          <div class="field"><label>Program</label><input type="text" value="${esc(s.program)}" disabled></div>
          <div class="field"><label>Year Level</label><input type="text" value="Year ${s.yearLevel}" disabled></div>
        </div>
        <div class="row2">
          <div class="field"><label>Gender</label>
            <select id="p_gender">
              <option value="" ${!s.gender?'selected':''}>Select</option>
              <option value="Male" ${s.gender==='Male'?'selected':''}>Male</option>
              <option value="Female" ${s.gender==='Female'?'selected':''}>Female</option>
            </select>
          </div>
          <div class="field"><label>Birthdate</label><input type="date" id="p_birthdate" value="${esc(s.birthdate||'')}"></div>
        </div>
        <div class="field"><label>Contact No.</label><input type="text" id="p_contact" value="${esc(s.contact||'')}" required></div>
        <div class="field"><label>Address</label><textarea id="p_address" rows="2">${esc(s.address||'')}</textarea></div>
        <button class="btn btn-primary" type="submit">Save Changes</button>
      </form>
    </div>
    <div class="card" style="max-width:560px;">
      <h3 style="margin-bottom:10px;">Change Password</h3>
      <div id="pwMsg"></div>
      <form onsubmit="return studentChangePassword(event)">
        <div class="field"><label>Current Password</label><input type="password" id="p_curpass" required></div>
        <div class="field"><label>New Password</label><input type="password" id="p_newpass" required minlength="6"></div>
        <button class="btn btn-outline" type="submit">${icon('key')} Update Password</button>
      </form>
    </div>
  `;
}

function saveProfile(e){
  e.preventDefault();
  const s = getStudent();
  s.gender = document.getElementById('p_gender').value;
  s.birthdate = document.getElementById('p_birthdate').value;
  s.contact = document.getElementById('p_contact').value.trim();
  s.address = document.getElementById('p_address').value.trim();
  persist();
  document.getElementById('profMsg').innerHTML = `<div class="msg msg-success">Profile updated successfully.</div>`;
  toast('Profile updated.');
  return false;
}

/* =========================================================
   ADMIN SHELL
   ========================================================= */
function renderAdminShell(){
  const admin = DB.users.find(u=>u.id===session.id);
  const navs = [
    ['dashboard','Dashboard','dashboard'],
    ['students','Students','students'],
    ['enrollments','Enrollment Requests','enroll'],
    ['courses','Courses / Subjects','courses'],
    ['programs','Programs','programs'],
    ['announcements','Announcements','announce'],
    ['settings','Settings','settings']
  ];
  const pendingCount = DB.enrollments.filter(e=>e.status==='pending').length;
  return `
  <div class="shell">
    <div class="sidebar ${ui.sidebarOpen?'open':''}">
      <div class="brand">
        <div class="mark">CTU</div>
        <div>Cebu Technological<br>University &mdash; Main Campus<br><span style="color:#8FAE9D;">Admin Console</span></div>
      </div>
      ${navs.map(([k,l,ic])=>`
        <button class="navitem ${ui.adminTab===k?'active':''}" onclick="ui.adminTab='${k}';ui.sidebarOpen=false;render()">
          ${icon(ic)} <span>${esc(l)}</span>
          ${k==='enrollments' && pendingCount>0 ? `<span class="badge badge-pending" style="margin-left:auto;">${pendingCount}</span>` : ''}
        </button>`).join('')}
      <div class="spacer"></div>
      <button class="navitem" onclick="handleLogout()">${icon('logout')} <span>Log Out</span></button>
    </div>
    <div class="main">
      <div class="topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <button class="icon-btn no-print" style="display:none;" id="mobileMenuBtn" onclick="ui.sidebarOpen=!ui.sidebarOpen;render()">${icon('menu')}</button>
          <div class="title">${esc(navLabel(navs, ui.adminTab))}</div>
        </div>
        <div class="who">
          <div style="text-align:right;">
            <div style="font-size:13px;font-weight:700;">${esc(admin.name)}</div>
            <div style="font-size:11.5px;color:var(--muted);">${esc(admin.position||'Administrator')}</div>
          </div>
          <div class="avatar">${esc(initials(admin.name))}</div>
        </div>
      </div>
      <div class="content">
        ${ui.adminTab==='dashboard' ? renderAdminDashboard() : ''}
        ${ui.adminTab==='students' ? renderAdminStudents() : ''}
        ${ui.adminTab==='enrollments' ? renderAdminEnrollments() : ''}
        ${ui.adminTab==='courses' ? renderAdminCourses() : ''}
        ${ui.adminTab==='programs' ? renderAdminPrograms() : ''}
        ${ui.adminTab==='announcements' ? renderAdminAnnouncements() : ''}
        ${ui.adminTab==='settings' ? renderAdminSettings() : ''}
      </div>
    </div>
  </div>`;
}
function navLabel(navs, key){ const f = navs.find(n=>n[0]===key); return f?f[1]:''; }
function initials(name){ return name.split(' ').map(p=>p[0]).slice(0,2).join('').toUpperCase(); }

function renderAdminDashboard(){
  const students = DB.users.filter(u=>u.role==='student');
  const pending = DB.enrollments.filter(e=>e.status==='pending');
  const approved = DB.enrollments.filter(e=>e.status==='approved' && e.schoolYear===SCHOOL_YEAR && e.semester===CURRENT_SEM);
  return `
    <div class="cardgrid">
      <div class="stat"><div class="accent"></div><div class="n">${students.length}</div><div class="l">TOTAL STUDENTS</div></div>
      <div class="stat"><div class="accent"></div><div class="n">${pending.length}</div><div class="l">PENDING ENROLLMENT REQUESTS</div></div>
      <div class="stat"><div class="accent"></div><div class="n">${approved.length}</div><div class="l">APPROVED THIS SEMESTER</div></div>
      <div class="stat"><div class="accent"></div><div class="n">${DB.courses.length}</div><div class="l">SUBJECT OFFERINGS</div></div>
    </div>

    <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:20px;align-items:start;">
      <div class="card">
        <div class="card-head"><h3>Enrollment by Program</h3></div>
        ${renderProgramBars()}
      </div>
      <div class="card">
        <div class="card-head"><h3>Recent Activity</h3></div>
        <div style="max-height:320px;overflow-y:auto;">
        ${DB.activity.slice(0,12).map(a=>`
          <div style="padding:9px 0;border-bottom:1px solid var(--line);font-size:13px;">
            <div>${esc(a.text)}</div>
            <div style="font-size:11px;color:#93A199;margin-top:2px;">${fmtDate(a.date)}</div>
          </div>`).join('') || '<div class="empty" style="padding:20px;">No activity yet.</div>'}
        </div>
      </div>
    </div>
  `;
}

function renderProgramBars(){
  const students = DB.users.filter(u=>u.role==='student');
  const max = Math.max(1, ...DB.programs.map(p=>students.filter(s=>s.program===p.code).length));
  return DB.programs.map(p=>{
    const count = students.filter(s=>s.program===p.code).length;
    const pct = Math.round((count/max)*100);
    return `
      <div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
          <span style="font-weight:600;">${p.code}</span><span style="color:var(--muted);">${count} student(s)</span>
        </div>
        <div style="background:#EFEDE4;border-radius:4px;height:8px;overflow:hidden;">
          <div style="width:${pct}%;background:var(--green-600);height:100%;"></div>
        </div>
      </div>`;
  }).join('');
}

/* =========================================================
   ADMIN: STUDENTS
   ========================================================= */
function renderAdminStudents(){
  const f = ui.studentFilter;
  let list = DB.users.filter(u=>u.role==='student');
  if(f.q) list = list.filter(s => (s.name+s.studentNo+s.username).toLowerCase().includes(f.q.toLowerCase()));
  if(f.program) list = list.filter(s => s.program === f.program);
  if(f.status) list = list.filter(s => (s.status||'active') === f.status);

  const progOpts = DB.programs.map(p=>`<option value="${p.code}" ${f.program===p.code?'selected':''}>${p.code}</option>`).join('');

  return `
    <div class="card-head" style="margin-bottom:14px;">
      <h3 style="font-size:18px;">Manage Students (${list.length})</h3>
      <button class="btn btn-primary btn-sm" onclick="openAddStudentModal()">${icon('plus')} Add Student</button>
    </div>
    <div class="searchbar">
      <input type="text" placeholder="Search by name, student no. or username" value="${esc(f.q)}" oninput="ui.studentFilter.q=this.value;rerenderAdminTab()">
      <select onchange="ui.studentFilter.program=this.value;rerenderAdminTab()">
        <option value="">All Programs</option>${progOpts}
      </select>
      <select onchange="ui.studentFilter.status=this.value;rerenderAdminTab()">
        <option value="">All Status</option>
        <option value="active" ${f.status==='active'?'selected':''}>Active</option>
        <option value="inactive" ${f.status==='inactive'?'selected':''}>Inactive</option>
      </select>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Student No.</th><th>Name</th><th>Program</th><th>Year</th><th>Contact</th><th>Status</th><th></th></tr></thead>
        <tbody>
          ${list.length===0 ? `<tr><td colspan="7"><div class="empty">No students found.</div></td></tr>` :
          list.map(s=>`
            <tr>
              <td>${esc(s.studentNo)}</td>
              <td>${esc(s.name)}</td>
              <td>${esc(s.program)}</td>
              <td>${s.yearLevel}</td>
              <td>${esc(s.contact||'—')}</td>
              <td><span class="badge badge-${(s.status||'active')==='active'?'active':'inactive'}">${(s.status||'active')}</span></td>
              <td>
                <div class="table-actions">
                  <button class="icon-btn" title="View" onclick="viewStudentModal('${s.id}')">${icon('eye')}</button>
                  <button class="icon-btn" title="Edit" onclick="editStudentModal('${s.id}')">${icon('edit')}</button>
                  <button class="icon-btn" title="Reset password" onclick="resetStudentPassword('${s.id}')">${icon('key')}</button>
                  <button class="icon-btn" title="Delete" onclick="deleteStudent('${s.id}')">${icon('trash')}</button>
                </div>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function rerenderAdminTab(){
  const app = document.getElementById('app');
  app.innerHTML = renderAdminShell();
}

function viewStudentModal(id){
  const s = DB.users.find(u=>u.id===id);
  const hist = studentEnrollments(id);
  openModal(`
    <div class="modal-head"><h3>${esc(s.name)}</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <div class="row2">
      <div class="field"><label>Student No.</label><input value="${esc(s.studentNo)}" disabled></div>
      <div class="field"><label>Username</label><input value="${esc(s.username)}" disabled></div>
      <div class="field"><label>Program</label><input value="${esc(s.program)}" disabled></div>
      <div class="field"><label>Year Level</label><input value="Year ${s.yearLevel}" disabled></div>
      <div class="field"><label>Gender</label><input value="${esc(s.gender||'—')}" disabled></div>
      <div class="field"><label>Birthdate</label><input value="${esc(s.birthdate||'—')}" disabled></div>
      <div class="field"><label>Contact</label><input value="${esc(s.contact||'—')}" disabled></div>
      <div class="field"><label>Status</label><input value="${s.status||'active'}" disabled></div>
    </div>
    <div class="field"><label>Address</label><textarea disabled rows="2">${esc(s.address||'—')}</textarea></div>
    <h4 style="margin-top:14px;">Enrollment History</h4>
    ${hist.length===0 ? '<p>No enrollment records.</p>' :
      hist.map(e=>`<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line);font-size:13px;">
        <span>${e.schoolYear} &middot; ${e.semester}</span>${badgeHtml(e.status)}</div>`).join('')}
    <div style="margin-top:16px;text-align:right;"><button class="btn btn-outline" onclick="closeModal()">Close</button></div>
  `);
}

function editStudentModal(id){
  const s = DB.users.find(u=>u.id===id);
  const progOpts = DB.programs.map(p=>`<option value="${p.code}" ${s.program===p.code?'selected':''}>${p.code}</option>`).join('');
  openModal(`
    <div class="modal-head"><h3>Edit Student</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <form onsubmit="return saveEditedStudent(event,'${id}')">
      <div class="field"><label>Full Name</label><input type="text" id="e_name" value="${esc(s.name)}" required></div>
      <div class="row2">
        <div class="field"><label>Program</label><select id="e_program">${progOpts}</select></div>
        <div class="field"><label>Year Level</label>
          <select id="e_year">
            ${[1,2,3,4].map(y=>`<option value="${y}" ${s.yearLevel==y?'selected':''}>Year ${y}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>Contact No.</label><input type="text" id="e_contact" value="${esc(s.contact||'')}"></div>
        <div class="field"><label>Status</label>
          <select id="e_status">
            <option value="active" ${s.status!=='inactive'?'selected':''}>Active</option>
            <option value="inactive" ${s.status==='inactive'?'selected':''}>Inactive</option>
          </select>
        </div>
      </div>
      <div class="field"><label>Address</label><textarea id="e_address" rows="2">${esc(s.address||'')}</textarea></div>
      <div style="text-align:right;margin-top:14px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </div>
    </form>
  `);
}
function saveEditedStudent(e, id){
  e.preventDefault();
  const s = DB.users.find(u=>u.id===id);
  s.name = document.getElementById('e_name').value.trim();
  s.program = document.getElementById('e_program').value;
  s.yearLevel = parseInt(document.getElementById('e_year').value,10);
  s.contact = document.getElementById('e_contact').value.trim();
  s.status = document.getElementById('e_status').value;
  s.address = document.getElementById('e_address').value.trim();
  logActivity(`Admin updated student record: ${s.name} (${s.studentNo}).`);
  persist();
  closeModal();
  rerenderAdminTab();
  toast('Student updated.');
  return false;
}

function openAddStudentModal(){
  const progOpts = DB.programs.map(p=>`<option value="${p.code}">${p.code}</option>`).join('');
  openModal(`
    <div class="modal-head"><h3>Add Student</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <div id="addStuMsg"></div>
    <form onsubmit="return saveNewStudent(event)">
      <div class="field"><label>Full Name</label><input type="text" id="n_name" required></div>
      <div class="row2">
        <div class="field"><label>Username</label><input type="text" id="n_username" required></div>
        <div class="field"><label>Temporary Password</label><input type="text" id="n_password" value="Student@123" required></div>
      </div>
      <div class="row2">
        <div class="field"><label>Program</label><select id="n_program">${progOpts}</select></div>
        <div class="field"><label>Year Level</label>
          <select id="n_year"><option value="1">Year 1</option><option value="2">Year 2</option><option value="3">Year 3</option><option value="4">Year 4</option></select>
        </div>
      </div>
      <div class="field"><label>Contact No.</label><input type="text" id="n_contact"></div>
      <div style="text-align:right;margin-top:14px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Create Account</button>
      </div>
    </form>
  `);
}
function saveNewStudent(e){
  e.preventDefault();
  const username = document.getElementById('n_username').value.trim();
  if(DB.users.some(u=>u.username.toLowerCase()===username.toLowerCase())){
    document.getElementById('addStuMsg').innerHTML = `<div class="msg msg-error">Username already taken.</div>`;
    return false;
  }
  const newStu = EntityFactory.create('student', {
    username,
    password: document.getElementById('n_password').value,
    name: document.getElementById('n_name').value.trim(),
    program: document.getElementById('n_program').value,
    yearLevel: parseInt(document.getElementById('n_year').value,10),
    contact: document.getElementById('n_contact').value.trim()
  });
  DB.users.push(newStu);
  logActivity(`Admin added new student: ${newStu.name} (${newStu.studentNo}).`);
  persist();
  closeModal();
  rerenderAdminTab();
  toast('Student account created.');
  return false;
}

function resetStudentPassword(id){
  const s = DB.users.find(u=>u.id===id);
  if(!confirm(`Reset password for ${s.name} to the default "Student@123"?`)) return;
  s.password = 'Student@123';
  logActivity(`Admin reset password for ${s.name}.`);
  persist();
  toast('Password reset to Student@123.');
}
function deleteStudent(id){
  const s = DB.users.find(u=>u.id===id);
  if(!confirm(`Delete ${s.name}'s account? This also removes their enrollment records. This cannot be undone.`)) return;
  DB.users = DB.users.filter(u=>u.id!==id);
  DB.enrollments = DB.enrollments.filter(e=>e.studentId!==id);
  DB.courses.forEach(c => c.enrolledIds = c.enrolledIds.filter(sid=>sid!==id));
  logActivity(`Admin deleted student account: ${s.name} (${s.studentNo}).`);
  persist();
  rerenderAdminTab();
  toast('Student account deleted.');
}

/* =========================================================
   ADMIN: ENROLLMENT REQUESTS
   ========================================================= */
function renderAdminEnrollments(){
  const all = DB.enrollments.slice().sort((a,b)=> new Date(b.dateSubmitted)-new Date(a.dateSubmitted));
  const pending = all.filter(e=>e.status==='pending');
  const processed = all.filter(e=>e.status!=='pending');
  return `
    <h3 style="font-size:18px;margin-bottom:14px;">Pending Requests (${pending.length})</h3>
    ${pending.length===0 ? `<div class="card empty"><div class="big">✅</div>No pending enrollment requests.</div>` :
      pending.map(enr => renderEnrollmentCard(enr, true)).join('')}

    <h3 style="font-size:18px;margin:26px 0 14px 0;">Processed Requests</h3>
    ${processed.length===0 ? `<div class="card empty">No processed requests yet.</div>` :
      `<div class="table-wrap"><table>
        <thead><tr><th>Student</th><th>Program</th><th>SY / Sem</th><th>Units</th><th>Status</th><th>Processed</th><th></th></tr></thead>
        <tbody>
        ${processed.map(enr=>{
          const s = DB.users.find(u=>u.id===enr.studentId);
          return `<tr>
            <td>${esc(s?s.name:'Unknown')}</td><td>${esc(s?s.program:'—')}</td>
            <td>${enr.schoolYear}, ${enr.semester}</td><td>${enr.totalUnits}</td>
            <td>${badgeHtml(enr.status)}</td><td>${fmtDate(enr.dateProcessed)}</td>
            <td><button class="btn btn-outline btn-sm" onclick="viewEnrollmentDetail('${enr.id}')">View</button></td>
          </tr>`;
        }).join('')}
        </tbody></table></div>`}
  `;
}

function renderEnrollmentCard(enr, actionable){
  const s = DB.users.find(u=>u.id===enr.studentId);
  const courses = DB.courses.filter(c=>enr.courseIds.includes(c.id));
  return `
    <div class="card">
      <div class="card-head">
        <div>
          <h3>${esc(s?s.name:'Unknown Student')} <span style="font-weight:400;color:var(--muted);font-size:13px;">&middot; ${esc(s?s.studentNo:'')}</span></h3>
          <div style="font-size:12.5px;color:var(--muted);">${esc(s?s.program:'')}-${s?s.yearLevel:''} &middot; Submitted ${fmtDate(enr.dateSubmitted)}</div>
        </div>
        <div style="text-align:right;">${badgeHtml(enr.status)}<div style="font-size:12.5px;color:var(--muted);margin-top:4px;">${enr.totalUnits} units</div></div>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Code</th><th>Subject</th><th>Units</th><th>Schedule</th></tr></thead>
        <tbody>${courses.map(c=>`<tr><td>${esc(c.code)}</td><td>${esc(c.title)}</td><td>${c.units}</td><td>${esc(c.schedule)}</td></tr>`).join('')}</tbody></table>
      </div>
      ${actionable ? `
        <div class="field" style="margin-top:14px;"><label>Remarks (optional)</label><input type="text" id="remarks_${enr.id}" placeholder="e.g. Please settle balance at the Cashier's Office"></div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-primary" onclick="processEnrollment('${enr.id}','approved')">${icon('check')} Approve</button>
          <button class="btn btn-danger" onclick="processEnrollment('${enr.id}','rejected')">${icon('x')} Reject</button>
        </div>` : ''}
    </div>
  `;
}

function processEnrollment(id, status){
  const enr = DB.enrollments.find(e=>e.id===id);
  const remarksEl = document.getElementById('remarks_'+id);
  enr.status = status;
  enr.remarks = remarksEl ? remarksEl.value.trim() : (enr.remarks||'');
  enr.dateProcessed = nowISO();
  const s = DB.users.find(u=>u.id===enr.studentId);
  if(status==='rejected'){
    enr.courseIds.forEach(cid=>{
      const c = DB.courses.find(x=>x.id===cid);
      if(c) c.enrolledIds = c.enrolledIds.filter(sid=>sid!==enr.studentId);
    });
  }
  logActivity(`Admin ${status} the enrollment request of ${s?s.name:'a student'}.`);
  persist();
  rerenderAdminTab();
  toast(`Enrollment ${status}.`);
}

function viewEnrollmentDetail(id){
  const enr = DB.enrollments.find(e=>e.id===id);
  openModal(`
    <div class="modal-head"><h3>Enrollment Detail</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    ${renderEnrollmentCard(enr, false)}
    <div style="text-align:right;"><button class="btn btn-outline" onclick="closeModal()">Close</button></div>
  `, true);
}

/* =========================================================
   ADMIN: COURSES / SUBJECTS
   ========================================================= */
function renderAdminCourses(){
  const f = ui.courseFilter;
  let list = DB.courses.slice();
  if(f.q) list = list.filter(c => (c.code+c.title).toLowerCase().includes(f.q.toLowerCase()));
  if(f.program) list = list.filter(c => c.program === f.program);
  if(f.year) list = list.filter(c => c.yearLevel === parseInt(f.year,10));
  const progOpts = DB.programs.map(p=>`<option value="${p.code}" ${f.program===p.code?'selected':''}>${p.code}</option>`).join('');

  return `
    <div class="card-head" style="margin-bottom:14px;">
      <h3 style="font-size:18px;">Courses / Subject Offerings (${list.length})</h3>
      <button class="btn btn-primary btn-sm" onclick="openCourseModal()">${icon('plus')} Add Subject</button>
    </div>
    <div class="searchbar">
      <input type="text" placeholder="Search by code or title" value="${esc(f.q)}" oninput="ui.courseFilter.q=this.value;rerenderAdminTab()">
      <select onchange="ui.courseFilter.program=this.value;rerenderAdminTab()"><option value="">All Programs</option>${progOpts}</select>
      <select onchange="ui.courseFilter.year=this.value;rerenderAdminTab()">
        <option value="">All Years</option>
        <option value="1" ${f.year==='1'?'selected':''}>Year 1</option>
        <option value="2" ${f.year==='2'?'selected':''}>Year 2</option>
        <option value="3" ${f.year==='3'?'selected':''}>Year 3</option>
        <option value="4" ${f.year==='4'?'selected':''}>Year 4</option>
      </select>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Code</th><th>Title</th><th>Units</th><th>Program</th><th>Year</th><th>Schedule</th><th>Slots</th><th></th></tr></thead>
        <tbody>
        ${list.length===0 ? `<tr><td colspan="8"><div class="empty">No subjects found.</div></td></tr>` :
        list.map(c=>`
          <tr>
            <td>${esc(c.code)}</td><td>${esc(c.title)}</td><td>${c.units}</td><td>${esc(c.program)}</td><td>${c.yearLevel}</td>
            <td>${esc(c.schedule)}</td><td>${c.enrolledIds.length}/${c.slots}</td>
            <td><div class="table-actions">
              <button class="icon-btn" title="Edit" onclick="openCourseModal('${c.id}')">${icon('edit')}</button>
              <button class="icon-btn" title="Delete" onclick="deleteCourse('${c.id}')">${icon('trash')}</button>
            </div></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openCourseModal(id){
  const c = id ? DB.courses.find(x=>x.id===id) : null;
  const progOpts = DB.programs.map(p=>`<option value="${p.code}" ${c&&c.program===p.code?'selected':''}>${p.code}</option>`).join('');
  openModal(`
    <div class="modal-head"><h3>${c?'Edit':'Add'} Subject</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <form onsubmit="return saveCourse(event,'${id||''}')">
      <div class="row2">
        <div class="field"><label>Subject Code</label><input type="text" id="c_code" value="${c?esc(c.code):''}" required></div>
        <div class="field"><label>Units</label><input type="number" id="c_units" min="1" max="6" value="${c?c.units:3}" required></div>
      </div>
      <div class="field"><label>Subject Title</label><input type="text" id="c_title" value="${c?esc(c.title):''}" required></div>
      <div class="row2">
        <div class="field"><label>Program</label><select id="c_program">${progOpts}</select></div>
        <div class="field"><label>Year Level</label>
          <select id="c_year">${[1,2,3,4].map(y=>`<option value="${y}" ${c&&c.yearLevel==y?'selected':''}>Year ${y}</option>`).join('')}</select>
        </div>
      </div>
      <div class="row2">
        <div class="field"><label>Schedule</label><input type="text" id="c_schedule" placeholder="e.g. MWF 8:00-9:00AM" value="${c?esc(c.schedule):''}" required></div>
        <div class="field"><label>Room</label><input type="text" id="c_room" value="${c?esc(c.room):''}" required></div>
      </div>
      <div class="field"><label>Slots</label><input type="number" id="c_slots" min="1" value="${c?c.slots:35}" required></div>
      <div style="text-align:right;margin-top:14px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Subject</button>
      </div>
    </form>
  `);
}
function saveCourse(e, id){
  e.preventDefault();
  const data = {
    code: document.getElementById('c_code').value.trim().toUpperCase(),
    title: document.getElementById('c_title').value.trim(),
    units: parseInt(document.getElementById('c_units').value,10),
    program: document.getElementById('c_program').value,
    yearLevel: parseInt(document.getElementById('c_year').value,10),
    schedule: document.getElementById('c_schedule').value.trim(),
    room: document.getElementById('c_room').value.trim(),
    slots: parseInt(document.getElementById('c_slots').value,10)
  };
  if(id){
    const c = DB.courses.find(x=>x.id===id);
    Object.assign(c, data);
    logActivity(`Admin updated subject ${c.code}.`);
  } else {
    DB.courses.push(EntityFactory.create('course', data));
    logActivity(`Admin added new subject ${data.code}.`);
  }
  persist();
  closeModal();
  rerenderAdminTab();
  toast('Subject saved.');
  return false;
}
function deleteCourse(id){
  const c = DB.courses.find(x=>x.id===id);
  if(!confirm(`Delete subject ${c.code} - ${c.title}?`)) return;
  DB.courses = DB.courses.filter(x=>x.id!==id);
  logActivity(`Admin deleted subject ${c.code}.`);
  persist();
  rerenderAdminTab();
  toast('Subject deleted.');
}

/* =========================================================
   ADMIN: PROGRAMS
   ========================================================= */
function renderAdminPrograms(){
  return `
    <div class="card-head" style="margin-bottom:14px;">
      <h3 style="font-size:18px;">Academic Programs (${DB.programs.length})</h3>
      <button class="btn btn-primary btn-sm" onclick="openProgramModal()">${icon('plus')} Add Program</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Code</th><th>Program Name</th><th>Students</th><th>Subjects Offered</th><th></th></tr></thead>
        <tbody>
        ${DB.programs.map(p=>{
          const studentCount = DB.users.filter(u=>u.role==='student' && u.program===p.code).length;
          const courseCount = DB.courses.filter(c=>c.program===p.code).length;
          return `<tr>
            <td>${esc(p.code)}</td><td>${esc(p.name)}</td><td>${studentCount}</td><td>${courseCount}</td>
            <td><div class="table-actions">
              <button class="icon-btn" title="Edit" onclick="openProgramModal('${p.id}')">${icon('edit')}</button>
              <button class="icon-btn" title="Delete" onclick="deleteProgram('${p.id}')">${icon('trash')}</button>
            </div></td>
          </tr>`;
        }).join('')}
        </tbody>
      </table>
    </div>
  `;
}
function openProgramModal(id){
  const p = id ? DB.programs.find(x=>x.id===id) : null;
  openModal(`
    <div class="modal-head"><h3>${p?'Edit':'Add'} Program</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <form onsubmit="return saveProgram(event,'${id||''}')">
      <div class="field"><label>Program Code</label><input type="text" id="pr_code" value="${p?esc(p.code):''}" placeholder="e.g. BSIT" required></div>
      <div class="field"><label>Program Name</label><input type="text" id="pr_name" value="${p?esc(p.name):''}" placeholder="e.g. Bachelor of Science in Information Technology" required></div>
      <div style="text-align:right;margin-top:14px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Program</button>
      </div>
    </form>
  `);
}
function saveProgram(e, id){
  e.preventDefault();
  const code = document.getElementById('pr_code').value.trim().toUpperCase();
  const name = document.getElementById('pr_name').value.trim();
  if(id){
    const p = DB.programs.find(x=>x.id===id);
    p.code = code; p.name = name;
    logActivity(`Admin updated program ${code}.`);
  } else {
    DB.programs.push(EntityFactory.create('program', {code, name}));
    logActivity(`Admin added new program ${code}.`);
  }
  persist();
  closeModal();
  rerenderAdminTab();
  toast('Program saved.');
  return false;
}
function deleteProgram(id){
  const p = DB.programs.find(x=>x.id===id);
  const inUse = DB.users.some(u=>u.program===p.code) || DB.courses.some(c=>c.program===p.code);
  if(inUse && !confirm(`"${p.code}" has students or subjects linked to it. Delete anyway? (linked records will keep the old program code as text)`)) return;
  if(!inUse && !confirm(`Delete program ${p.code}?`)) return;
  DB.programs = DB.programs.filter(x=>x.id!==id);
  logActivity(`Admin deleted program ${p.code}.`);
  persist();
  rerenderAdminTab();
  toast('Program deleted.');
}

/* =========================================================
   ADMIN: ANNOUNCEMENTS
   ========================================================= */
function renderAdminAnnouncements(){
  return `
    <div class="card-head" style="margin-bottom:14px;">
      <h3 style="font-size:18px;">Announcements (${DB.announcements.length})</h3>
      <button class="btn btn-primary btn-sm" onclick="openAnnouncementModal()">${icon('plus')} New Announcement</button>
    </div>
    ${DB.announcements.length===0 ? `<div class="card empty"><div class="big">📭</div>No announcements posted.</div>` :
      DB.announcements.map(a=>`
        <div class="card">
          <div class="card-head">
            <div><h3 style="font-size:15px;">${esc(a.title)}</h3><div style="font-size:11.5px;color:var(--muted);">${fmtDate(a.date)}</div></div>
            <div class="table-actions"><button class="icon-btn" onclick="deleteAnnouncement('${a.id}')">${icon('trash')}</button></div>
          </div>
          <p>${esc(a.body)}</p>
        </div>`).join('')}
  `;
}
function openAnnouncementModal(){
  openModal(`
    <div class="modal-head"><h3>New Announcement</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <form onsubmit="return saveAnnouncement(event)">
      <div class="field"><label>Title</label><input type="text" id="an_title" required></div>
      <div class="field"><label>Message</label><textarea id="an_body" rows="4" required></textarea></div>
      <div style="text-align:right;margin-top:14px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Post Announcement</button>
      </div>
    </form>
  `);
}
function saveAnnouncement(e){
  e.preventDefault();
  DB.announcements.unshift(EntityFactory.create('announcement', {
    title: document.getElementById('an_title').value.trim(),
    body: document.getElementById('an_body').value.trim()
  }));
  logActivity('Admin posted a new announcement.');
  persist();
  closeModal();
  rerenderAdminTab();
  toast('Announcement posted.');
  return false;
}
function deleteAnnouncement(id){
  if(!confirm('Delete this announcement?')) return;
  DB.announcements = DB.announcements.filter(a=>a.id!==id);
  persist();
  rerenderAdminTab();
  toast('Announcement deleted.');
}

/* =========================================================
   ADMIN: SETTINGS
   ========================================================= */
function renderAdminSettings(){
  const admin = DB.users.find(u=>u.id===session.id);
  const admins = DB.users.filter(u=>u.role==='admin');
  return `
    <div class="card" style="max-width:520px;">
      <h3 style="margin-bottom:12px;">Change Password</h3>
      <div id="adminPwMsg"></div>
      <form onsubmit="return adminChangePassword(event)">
        <div class="field"><label>Current Password</label><input type="password" id="ap_cur" required></div>
        <div class="field"><label>New Password</label><input type="password" id="ap_new" required minlength="6"></div>
        <button class="btn btn-primary" type="submit">${icon('key')} Update Password</button>
      </form>
    </div>

    <div class="card" style="max-width:520px;">
      <div class="card-head"><h3>Administrator Accounts</h3><button class="btn btn-outline btn-sm" onclick="openAddAdminModal()">${icon('plus')} Add Admin</button></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Username</th><th>Name</th><th>Position</th></tr></thead>
        <tbody>${admins.map(a=>`<tr><td>${esc(a.username)}</td><td>${esc(a.name)}</td><td>${esc(a.position||'Administrator')}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>

    <div class="card" style="max-width:520px;">
      <h3 style="margin-bottom:8px;">About this System</h3>
      <p>Cebu Technological University &mdash; Main Campus Enrollment System. This demo application stores all data locally in your browser (no external server). Clearing your browser data will reset it to the default seed data.</p>
      <button class="btn btn-danger btn-sm" onclick="resetSystemData()">${icon('trash')} Reset All Data</button>
    </div>
  `;
}
function adminChangePassword(e){
  e.preventDefault();
  const admin = DB.users.find(u=>u.id===session.id);
  const cur = document.getElementById('ap_cur').value;
  const nw = document.getElementById('ap_new').value;
  if(admin.password !== cur){
    document.getElementById('adminPwMsg').innerHTML = `<div class="msg msg-error">Current password is incorrect.</div>`;
    return false;
  }
  admin.password = nw;
  logActivity(`Admin ${admin.name} changed their password.`);
  persist();
  document.getElementById('adminPwMsg').innerHTML = `<div class="msg msg-success">Password updated successfully.</div>`;
  toast('Password changed.');
  return false;
}
function openAddAdminModal(){
  openModal(`
    <div class="modal-head"><h3>Add Administrator</h3><button class="close-x" onclick="closeModal()">${icon('x')}</button></div>
    <div id="addAdMsg"></div>
    <form onsubmit="return saveNewAdmin(event)">
      <div class="field"><label>Full Name</label><input type="text" id="na_name" required></div>
      <div class="field"><label>Position</label><input type="text" id="na_position" placeholder="e.g. Registrar Staff" value="Registrar Staff"></div>
      <div class="row2">
        <div class="field"><label>Username</label><input type="text" id="na_username" required></div>
        <div class="field"><label>Password</label><input type="text" id="na_password" required minlength="6"></div>
      </div>
      <div style="text-align:right;margin-top:14px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Create Admin Account</button>
      </div>
    </form>
  `);
}
function saveNewAdmin(e){
  e.preventDefault();
  const username = document.getElementById('na_username').value.trim();
  if(DB.users.some(u=>u.username.toLowerCase()===username.toLowerCase())){
    document.getElementById('addAdMsg').innerHTML = `<div class="msg msg-error">Username already taken.</div>`;
    return false;
  }
  DB.users.push(EntityFactory.create('admin', {
    username,
    password: document.getElementById('na_password').value,
    name: document.getElementById('na_name').value.trim(),
    position: document.getElementById('na_position').value.trim()
  }));
  logActivity(`New admin account created: ${document.getElementById('na_name').value.trim()}.`);
  persist();
  closeModal();
  rerenderAdminTab();
  toast('Administrator account created.');
  return false;
}
function resetSystemData(){
  if(!confirm('This will erase ALL data (students, courses, enrollments) and restore the original demo data. Continue?')) return;
  DB = DataStore.getInstance().reset();
  session = null;
  render();
  toast('System data has been reset.');
}

function studentChangePassword(e){
  e.preventDefault();
  const s = getStudent();
  const cur = document.getElementById('p_curpass').value;
  const nw = document.getElementById('p_newpass').value;
  if(s.password !== cur){
    document.getElementById('pwMsg').innerHTML = `<div class="msg msg-error">Current password is incorrect.</div>`;
    return false;
  }
  s.password = nw;
  persist();
  document.getElementById('pwMsg').innerHTML = `<div class="msg msg-success">Password updated successfully.</div>`;
  toast('Password changed.');
  document.getElementById('p_curpass').value=''; document.getElementById('p_newpass').value='';
  return false;
}

/* =========================================================
   INIT
   ========================================================= */
render();
