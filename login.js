document.addEventListener('DOMContentLoaded', () => {
  const tabLogin = document.getElementById('tabLogin');
  const tabSignup = document.getElementById('tabSignup');
  const formLogin = document.getElementById('formLogin');
  const formSignup = document.getElementById('formSignup');

  if(!tabLogin) return; // 로그인 페이지가 아니면 패스

  // 탭 전환 이벤트
  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active'); tabSignup.classList.remove('active');
    formLogin.classList.remove('hidden'); formSignup.classList.add('hidden');
  });
  tabSignup.addEventListener('click', () => {
    tabSignup.classList.add('active'); tabLogin.classList.remove('active');
    formSignup.classList.remove('hidden'); formLogin.classList.add('hidden');
  });

  // 회원가입 로직
  document.getElementById('signupBtn').addEventListener('click', () => {
    const id = document.getElementById('signupId').value.trim();
    const nick = document.getElementById('signupNick').value.trim();
    const pw = document.getElementById('signupPw').value.trim();
    const msg = document.getElementById('signupMsg');

    if(id.length < 4 || nick.length < 2 || pw.length < 6) {
      msg.style.color = '#ef4444';
      msg.textContent = '조건을 확인해주세요. (ID 4자, 닉네임 2자, PW 6자 이상)';
      return;
    }

    // 기존 가입된 유저들 불러오기
    let users = localStorage.getItem('opgg_users') ? JSON.parse(localStorage.getItem('opgg_users')) : [];
    
    // 중복 체크
    if(users.some(u => u.id === id)) {
      msg.style.color = '#ef4444';
      msg.textContent = '이미 존재하는 아이디입니다.';
      return;
    }

    // 신규 회원 추가 및 저장
    users.push({ id, nickname: nick, pw });
    localStorage.setItem('opgg_users', JSON.stringify(users));

    msg.style.color = '#10b981';
    msg.textContent = '회원가입 완료! 로그인 탭으로 이동합니다.';
    setTimeout(() => { tabLogin.click(); }, 1000);
  });

  // 로그인 로직
  document.getElementById('loginBtn').addEventListener('click', () => {
    const id = document.getElementById('loginId').value.trim();
    const pw = document.getElementById('loginPw').value.trim();
    const msg = document.getElementById('loginMsg');

    let users = localStorage.getItem('opgg_users') ? JSON.parse(localStorage.getItem('opgg_users')) : [];
    
    // 유저 검증
    const targetUser = users.find(u => u.id === id && u.pw === pw);

    if(targetUser) {
      // 세션 형태의 현재 유저 정보 세팅
      localStorage.setItem('opgg_current_user', JSON.stringify({ id: targetUser.id, nickname: targetUser.nickname }));
      msg.style.color = '#10b981';
      msg.textContent = '로그인 성공! 메인으로 이동합니다.';
      setTimeout(() => { location.href = 'index.html'; }, 1000);
    } else {
      msg.style.color = '#ef4444';
      msg.textContent = '아이디 또는 비밀번호가 틀렸습니다.';
    }
  });
});