// ======= Elements =======
const diseaseCards = document.getElementById('diseaseCards');
const diagnoseBtn = document.getElementById('diagnoseBtn');
const plantImage = document.getElementById('plantImage');
const results = document.getElementById('results');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// ======= Users Signup/Login (Local Storage) =======
document.getElementById('signupBtn')?.addEventListener('click', () => {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  if(name && email && password){
    let users = JSON.parse(localStorage.getItem('users')) || [];
    if(users.some(u => u.email === email)){
      alert('هذا البريد الإلكتروني مسجل بالفعل');
      return;
    }
    users.push({name, email, password});
    localStorage.setItem('users', JSON.stringify(users));
    alert('تم إنشاء الحساب بنجاح');
    window.location.href = 'login.html';
  } else alert('يرجى ملء جميع الحقول');
});

document.getElementById('loginBtn')?.addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  let users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);
  if(user){
    alert('تم تسجيل الدخول بنجاح');
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    window.location.href = 'index.html';
  } else alert('البريد الإلكتروني أو كلمة المرور غير صحيحة');
});

// ======= Contact Form (Local Storage) =======
document.getElementById('sendMessageBtn')?.addEventListener('click', () => {
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const message = document.getElementById('contactMessage').value;

  if(name && email && message){
    let messages = JSON.parse(localStorage.getItem('messages')) || [];
    messages.push({name, email, message, date: new Date().toLocaleString()});
    localStorage.setItem('messages', JSON.stringify(messages));
    alert('تم إرسال رسالتك بنجاح');
    document.getElementById('contactName').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactMessage').value = '';
  } else alert('يرجى ملء جميع الحقول');
});

// ======= عرض الأمراض =======
function displayDiseases(list = DISEASES){
  if(!diseaseCards) return;
  diseaseCards.innerHTML = list.map(d => `
    <div class="disease-card">
      <h3>${d.name}</h3>
      <img src="${d.image}" alt="${d.name}">
      <h4>الأعراض:</h4>
      <ul>${d.symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
      <h4>الأسباب:</h4>
      <ul>${d.causes.map(c => `<li>${c}</li>`).join('')}</ul>
      <h4>طرق الوقاية والعلاج:</h4>
      <ul>${d.treatment.map(t => `<li>${t}</li>`).join('')}</ul>
    </div>
  `).join('');
}
displayDiseases();

// ======= رفع الصورة وتشخيص مرض (تجريبي) =======
diagnoseBtn?.addEventListener('click', () => {
  if(!plantImage.files.length){
    alert('من فضلك ارفع صورة النبات');
    return;
  }
  const disease = DISEASES[Math.floor(Math.random() * DISEASES.length)];
  if(results){
    results.innerHTML = `
      <h3>نتيجة التشخيص: ${disease.name}</h3>
      <img src="${disease.image}" alt="${disease.name}" width="300">
      <h4>الأعراض:</h4>
      <ul>${disease.symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
      <h4>الأسباب:</h4>
      <ul>${disease.causes.map(c => `<li>${c}</li>`).join('')}</ul>
      <h4>طرق الوقاية والعلاج:</h4>
      <ul>${disease.treatment.map(t => `<li>${t}</li>`).join('')}</ul>
    `;
  }
});

// ======= البحث عن الأمراض بالاسم =======
searchBtn?.addEventListener('click', () => {
  if(!searchInput || !searchResults) return;
  const query = searchInput.value.trim().toLowerCase();
  const filtered = DISEASES.filter(d => d.name.toLowerCase().includes(query));
  if(!filtered.length){
    searchResults.innerHTML = '<p>لا توجد نتائج</p>';
    return;
  }
  searchResults.innerHTML = filtered.map(d => `
    <div class="disease-card">
      <h4>${d.name}</h4>
      <img src="${d.image}" alt="${d.name}" width="150">
      <ul>${d.symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
  `).join('');
});
