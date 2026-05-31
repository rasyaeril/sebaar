const apiBase = '/api';

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('sebarUser') || 'null');
}

function saveCurrentUser(user) {
  localStorage.setItem('sebarUser', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('sebarUser');
  window.location.href = '/language.html';
}

function setMessage(elementId, text, color = 'red') {
  const box = document.getElementById(elementId);
  if (!box) return;
  box.textContent = text;
  box.style.color = color;
}

async function postJson(url, data) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

async function getJson(url) {
  const response = await fetch(url);
  return response.json();
}

if (document.getElementById('languageForm')) {
  document.getElementById('languageForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const value = document.getElementById('language').value;
    localStorage.setItem('sebarLanguage', value);
    window.location.href = '/login.html';
  });
}

if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const result = await postJson(`${apiBase}/login`, { email, password });
    if (result.success) {
      saveCurrentUser(result.user);
      window.location.href = '/home.html';
    } else {
      setMessage('loginError', result.error || 'Gagal login.');
    }
  });
}

if (document.getElementById('signupForm')) {
  document.getElementById('signupForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const language = localStorage.getItem('sebarLanguage') || 'en';
    const result = await postJson(`${apiBase}/signup`, { name, email, password, phone, language });
    if (result.success) {
      window.location.href = '/login.html';
    } else {
      setMessage('signupError', result.error || 'Gagal membuat akun.');
    }
  });
}

if (document.getElementById('logoutButton')) {
  document.getElementById('logoutButton').addEventListener('click', logout);
}

if (document.getElementById('welcomeText')) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = '/login.html';
  } else {
    document.getElementById('welcomeText').textContent = `Halo, ${user.name}!`;
    document.getElementById('userInfo').textContent = `Email: ${user.email} • Bahasa: ${user.language || 'en'}`;
  }
}

if (document.getElementById('directMessageForm')) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = '/login.html';
  }

  const friendIdInput = document.getElementById('friendId');
  const messageInput = document.getElementById('messageText');
  const chatBox = document.getElementById('chatBox');

  async function refreshChat() {
    const friendId = friendIdInput.value.trim();
    if (!friendId) return;
    const result = await getJson(`${apiBase}/messages/${user.id}/${friendId}`);
    if (result.success) {
      chatBox.innerHTML = result.messages.map((msg) => {
        const cssClass = msg.from_user === user.id ? 'sent' : 'received';
        return `<div class="message-item ${cssClass}"><strong>${msg.from_name}:</strong> ${msg.message}<div style="font-size:12px;color:#64748b;margin-top:8px;">${msg.created_at}</div></div>`;
      }).join('');
    }
  }

  document.getElementById('sendMessageButton').addEventListener('click', async () => {
    const friendId = friendIdInput.value.trim();
    const message = messageInput.value.trim();
    if (!friendId || !message) {
      setMessage('chatError', 'Masukkan ID teman dan pesan.');
      return;
    }
    const result = await postJson(`${apiBase}/messages`, {
      fromUser: user.id,
      toUser: friendId,
      message,
    });
    if (result.success) {
      messageInput.value = '';
      setMessage('chatError', 'Pesan terkirim.', 'green');
      refreshChat();
    } else {
      setMessage('chatError', result.error || 'Gagal mengirim pesan.');
    }
  });

  document.getElementById('refreshChatButton').addEventListener('click', refreshChat);
}

if (document.getElementById('tripForm')) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = '/login.html';
  }

  const tripList = document.getElementById('tripList');

  async function loadTrips() {
    const result = await getJson(`${apiBase}/trips/${user.id}`);
    if (result.success) {
      tripList.innerHTML = result.trips.map((trip) => {
        return `<div class="trip-item"><strong>${trip.title}</strong><p>${trip.notes || ''}</p><small>${trip.start_date || ''} - ${trip.end_date || ''}</small></div>`;
      }).join('');
    }
  }

  document.getElementById('tripForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const title = document.getElementById('title').value.trim();
    const notes = document.getElementById('notes').value.trim();
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    if (!title) {
      setMessage('tripError', 'Judul perjalanan tidak boleh kosong.');
      return;
    }
    const result = await postJson(`${apiBase}/trips`, {
      userId: user.id,
      title,
      notes,
      startDate,
      endDate,
    });
    if (result.success) {
      setMessage('tripError', 'Catatan perjalanan tersimpan.', 'green');
      document.getElementById('tripForm').reset();
      loadTrips();
    } else {
      setMessage('tripError', result.error || 'Gagal menyimpan trip.');
    }
  });

  loadTrips();
}
