function renderNavLogin() {
  const statusEl = document.getElementById('loginStatus');

  if (!statusEl) return;

  const currentUser = localStorage.getItem('opgg_current_user');

  if (currentUser) {
    const user = JSON.parse(currentUser);

    statusEl.innerHTML = `
      <strong>${user.nickname}님</strong>
      <a href="#" id="logoutBtn">로그아웃</a>
    `;

    document.getElementById('logoutBtn').addEventListener('click', (e) => {
      e.preventDefault();

      localStorage.removeItem('opgg_current_user');

      location.reload();
    });

  } else {
    statusEl.innerHTML = `<a href="login.html">로그인</a>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderNavLogin();
});