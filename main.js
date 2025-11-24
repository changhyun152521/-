// 전역 변수
let currentUser = null;
let isAdmin = false;
let members = [
    { id: 1, name: '홍길동', email: 'hong@example.com', userId: 'hong123', role: 'student', joinDate: '2024-01-15' },
    { id: 2, name: '김철수', email: 'kim@example.com', userId: 'kim123', role: 'student', joinDate: '2024-02-20' },
    { id: 3, name: '이영희', email: 'lee@example.com', userId: 'lee123', role: 'student', joinDate: '2024-03-10' }
];

// 관리자 계정
const adminAccount = {
    userId: 'admin',
    password: 'admin123',
    name: '관리자',
    email: 'admin@leechang.com',
    role: 'admin'
};

// DOM 요소
const hamburger = document.getElementById('hamburger');
const menuIcon = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const signupLink = document.getElementById('signupLink');
const adminSection = document.getElementById('adminSection');
const memberTableBody = document.getElementById('memberTableBody');
const searchMember = document.getElementById('searchMember');
const addMemberBtn = document.getElementById('addMemberBtn');

// 햄버거 메뉴 토글
if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 모바일에서 메뉴 클릭 시 닫기
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
        }
    });
});

// 드롭다운 메뉴 (모바일에서도 작동)
document.querySelectorAll('.nav-item.dropdown').forEach(item => {
    const link = item.querySelector('a');
    if (link) {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const dropdown = item.querySelector('.dropdown-menu');
                if (dropdown) {
                    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
                }
            }
        });
    }
});

// 로그인 모달 열기
if (loginBtn) {
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'block';
    });
}

// 회원가입 모달 열기
if (signupBtn) {
    signupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.style.display = 'block';
    });
}

if (signupLink) {
    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none';
        signupModal.style.display = 'block';
    });
}

// 모달 닫기
if (closeLogin) {
    closeLogin.addEventListener('click', () => {
        loginModal.style.display = 'none';
    });
}

if (closeSignup) {
    closeSignup.addEventListener('click', () => {
        signupModal.style.display = 'none';
    });
}

// 모달 외부 클릭 시 닫기
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (e.target === signupModal) {
        signupModal.style.display = 'none';
    }
});

// 로그인 폼 제출
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userId = document.getElementById('loginId').value;
        const password = document.getElementById('loginPassword').value;
        const rememberId = document.getElementById('rememberId').checked;

        // 아이디 저장
        if (rememberId) {
            localStorage.setItem('savedUserId', userId);
        } else {
            localStorage.removeItem('savedUserId');
        }

        // 관리자 계정 확인
        if (userId === adminAccount.userId && password === adminAccount.password) {
            currentUser = adminAccount;
            isAdmin = true;
            alert('관리자로 로그인되었습니다.');
            updateUI();
            loginModal.style.display = 'none';
            loginForm.reset();
            return;
        }

        // 일반 회원 확인 (실제로는 서버에서 확인)
        const user = members.find(m => m.userId === userId);
        if (user && password === '1234') { // 간단한 예시, 실제로는 해시된 비밀번호 확인
            currentUser = user;
            isAdmin = false;
            alert('로그인되었습니다.');
            updateUI();
            loginModal.style.display = 'none';
            loginForm.reset();
        } else {
            alert('아이디 또는 비밀번호가 올바르지 않습니다.');
        }
    });
}

// 회원가입 폼 제출
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const userId = document.getElementById('signupId').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;

        // 아이디 중복 확인
        if (members.find(m => m.userId === userId)) {
            alert('이미 사용 중인 아이디입니다.');
            return;
        }

        // 이메일 중복 확인
        if (members.find(m => m.email === email)) {
            alert('이미 가입된 이메일입니다.');
            return;
        }

        // 새 회원 추가
        const newMember = {
            id: members.length + 1,
            name: name,
            userId: userId,
            email: email,
            password: password,
            role: 'student',
            joinDate: new Date().toISOString().split('T')[0]
        };

        members.push(newMember);
        alert('회원가입이 완료되었습니다.');
        signupModal.style.display = 'none';
        signupForm.reset();

        // 관리자면 회원 목록 업데이트
        if (isAdmin) {
            renderMembers();
        }
    });
}

// UI 업데이트 함수
function updateUI() {
    if (currentUser) {
        // 로그인 버튼을 로그아웃으로 변경
        if (loginBtn) {
            loginBtn.textContent = '로그아웃';
            loginBtn.href = '#';
            loginBtn.onclick = (e) => {
                e.preventDefault();
                logout();
            };
        }

        // 회원가입 버튼 숨기기
        if (signupBtn) {
            signupBtn.style.display = 'none';
        }

        // 관리자면 회원 관리 섹션 표시
        if (isAdmin && adminSection) {
            adminSection.style.display = 'block';
            renderMembers();
        } else if (adminSection) {
            adminSection.style.display = 'none';
        }
    } else {
        // 로그인 버튼 복원
        if (loginBtn) {
            loginBtn.textContent = '로그인';
            loginBtn.href = '#login';
            loginBtn.onclick = null;
        }

        // 회원가입 버튼 표시
        if (signupBtn) {
            signupBtn.style.display = 'block';
        }

        // 관리자 섹션 숨기기
        if (adminSection) {
            adminSection.style.display = 'none';
        }
    }
}

// 로그아웃 함수
function logout() {
    currentUser = null;
    isAdmin = false;
    alert('로그아웃되었습니다.');
    updateUI();
}

// 회원 목록 렌더링
function renderMembers(filteredMembers = null) {
    if (!memberTableBody) return;

    const membersToRender = filteredMembers || members;
    memberTableBody.innerHTML = '';

    if (membersToRender.length === 0) {
        memberTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">회원이 없습니다.</td></tr>';
        return;
    }

    membersToRender.forEach(member => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.email}</td>
            <td>${member.role === 'admin' ? '관리자' : '학생'}</td>
            <td>${member.joinDate}</td>
            <td>
                <button onclick="deleteMember(${member.id})" ${member.role === 'admin' ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>삭제</button>
            </td>
        `;
        memberTableBody.appendChild(row);
    });
}

// 회원 삭제 함수 (전역으로 등록)
window.deleteMember = function(id) {
    if (!isAdmin) {
        alert('권한이 없습니다.');
        return;
    }

    const member = members.find(m => m.id === id);
    if (member && member.role === 'admin') {
        alert('관리자는 삭제할 수 없습니다.');
        return;
    }

    if (confirm('정말 삭제하시겠습니까?')) {
        members = members.filter(m => m.id !== id);
        renderMembers();
        alert('회원이 삭제되었습니다.');
    }
};

// 회원 검색
if (searchMember) {
    searchMember.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm === '') {
            renderMembers();
        } else {
            const filtered = members.filter(m => 
                m.name.toLowerCase().includes(searchTerm) ||
                m.email.toLowerCase().includes(searchTerm) ||
                m.userId.toLowerCase().includes(searchTerm)
            );
            renderMembers(filtered);
        }
    });
}

// 회원 추가 버튼
if (addMemberBtn) {
    addMemberBtn.addEventListener('click', () => {
        if (!isAdmin) {
            alert('권한이 없습니다.');
            return;
        }

        const name = prompt('이름을 입력하세요:');
        if (!name) return;

        const userId = prompt('아이디를 입력하세요:');
        if (!userId) return;

        // 아이디 중복 확인
        if (members.find(m => m.userId === userId)) {
            alert('이미 사용 중인 아이디입니다.');
            return;
        }

        const email = prompt('이메일을 입력하세요:');
        if (!email) return;

        // 이메일 중복 확인
        if (members.find(m => m.email === email)) {
            alert('이미 가입된 이메일입니다.');
            return;
        }

        const newMember = {
            id: members.length + 1,
            name: name,
            userId: userId,
            email: email,
            role: 'student',
            joinDate: new Date().toISOString().split('T')[0]
        };

        members.push(newMember);
        renderMembers();
        alert('회원이 추가되었습니다.');
    });
}

// 연락 폼 제출
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('문의사항이 전송되었습니다. 빠른 시일 내에 답변드리겠습니다.');
        contactForm.reset();
    });
}

// 스크롤 시 헤더 스타일 변경
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.backgroundColor = 'rgba(26, 31, 53, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
        header.style.backgroundColor = 'rgba(26, 31, 53, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    // 저장된 아이디 불러오기
    const savedUserId = localStorage.getItem('savedUserId');
    if (savedUserId && document.getElementById('loginId')) {
        document.getElementById('loginId').value = savedUserId;
        document.getElementById('rememberId').checked = true;
    }

    // 스무스 스크롤
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#login' && href !== '#signup' && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // 모바일 메뉴 닫기
                    if (window.innerWidth <= 768) {
                        navMenu.classList.remove('active');
                    }
                }
            }
        });
    });

    // 수강후기 스크롤 기능
    const reviewsWrapper = document.getElementById('reviewsWrapper');
    const scrollLeftBtn = document.getElementById('scrollLeft');
    const scrollRightBtn = document.getElementById('scrollRight');

    if (reviewsWrapper && scrollLeftBtn && scrollRightBtn) {
        // 스크롤 위치에 따라 버튼 활성/비활성
        const updateScrollButtons = () => {
            const { scrollLeft, scrollWidth, clientWidth } = reviewsWrapper;
            
            if (scrollLeft <= 5) {
                scrollLeftBtn.style.opacity = '0.3';
                scrollLeftBtn.disabled = true;
            } else {
                scrollLeftBtn.style.opacity = '1';
                scrollLeftBtn.disabled = false;
            }

            if (scrollLeft + clientWidth >= scrollWidth - 5) {
                scrollRightBtn.style.opacity = '0.3';
                scrollRightBtn.disabled = true;
            } else {
                scrollRightBtn.style.opacity = '1';
                scrollRightBtn.disabled = false;
            }
        };

        // 스크롤 양 계산 (카드 너비 + gap)
        const getScrollAmount = () => {
            const firstCard = reviewsWrapper.querySelector('.review-card');
            if (firstCard) {
                const cardWidth = firstCard.offsetWidth;
                const gap = 30; // CSS gap 값
                return cardWidth + gap;
            }
            return 380; // 기본값
        };

        // 왼쪽 버튼 클릭
        scrollLeftBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            if (this.disabled) return;
            const scrollAmount = getScrollAmount();
            reviewsWrapper.scrollTo({
                left: reviewsWrapper.scrollLeft - scrollAmount,
                behavior: 'smooth'
            });
        };

        // 오른쪽 버튼 클릭
        scrollRightBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            if (this.disabled) return;
            const scrollAmount = getScrollAmount();
            reviewsWrapper.scrollTo({
                left: reviewsWrapper.scrollLeft + scrollAmount,
                behavior: 'smooth'
            });
        };

        // 마우스 드래그 기능
        let isDown = false;
        let startX = 0;
        let scrollLeftStart = 0;

        reviewsWrapper.addEventListener('mousedown', (e) => {
            // 버튼이나 버튼 내부 요소 클릭 시 드래그 방지
            if (e.target.closest('.scroll-btn')) {
                return;
            }
            isDown = true;
            reviewsWrapper.classList.add('dragging');
            startX = e.pageX;
            scrollLeftStart = reviewsWrapper.scrollLeft;
            reviewsWrapper.style.cursor = 'grabbing';
            e.preventDefault();
        });

        reviewsWrapper.addEventListener('mouseleave', () => {
            if (isDown) {
                isDown = false;
                reviewsWrapper.classList.remove('dragging');
                reviewsWrapper.style.cursor = 'grab';
            }
        });

        document.addEventListener('mouseup', () => {
            if (isDown) {
                isDown = false;
                reviewsWrapper.classList.remove('dragging');
                reviewsWrapper.style.cursor = 'grab';
            }
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const walk = (e.pageX - startX) * 2; // 스크롤 속도 조절
            reviewsWrapper.scrollLeft = scrollLeftStart - walk;
        });

        // 모바일 터치 드래그 기능
        let touchStartX = 0;
        let touchScrollLeftStart = 0;
        let isDragging = false;

        reviewsWrapper.addEventListener('touchstart', (e) => {
            // 버튼 터치가 아닐 때만 드래그 시작
            if (e.target.closest('.scroll-btn')) {
                return;
            }
            touchStartX = e.touches[0].pageX;
            touchScrollLeftStart = reviewsWrapper.scrollLeft;
            isDragging = true;
        }, { passive: true });

        reviewsWrapper.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const walk = (e.touches[0].pageX - touchStartX) * 1.5; // 터치 스크롤 속도
            reviewsWrapper.scrollLeft = touchScrollLeftStart - walk;
        }, { passive: true });

        reviewsWrapper.addEventListener('touchend', () => {
            isDragging = false;
        }, { passive: true });

        // 초기 상태 설정
        updateScrollButtons();

        // 스크롤 이벤트 리스너
        reviewsWrapper.addEventListener('scroll', updateScrollButtons);

        // 윈도우 리사이즈 시 업데이트
        window.addEventListener('resize', () => {
            updateScrollButtons();
        });
    }

    updateUI();

    // 스크롤 애니메이션 초기화
    initScrollAnimations();
});

// 스크롤 애니메이션 함수
function initScrollAnimations() {
    // 모바일 여부 확인
    const isMobile = window.innerWidth <= 768;
    
    // Intersection Observer 옵션 (모바일에서는 더 관대한 설정)
    const observerOptions = {
        threshold: isMobile ? 0.05 : 0.1,
        rootMargin: isMobile ? '0px 0px -20px 0px' : '0px 0px -50px 0px'
    };

    // 애니메이션을 적용할 요소들
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in, .slide-in-left, .slide-in-right, .scale-in');

    // Intersection Observer 생성
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // 한 번만 애니메이션을 실행하기 위해 관찰 중단
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 각 요소 관찰 시작
    animatedElements.forEach(element => {
        // 히어로 섹션 내부 요소는 즉시 애니메이션 적용
        const heroSection = document.querySelector('.hero');
        if (heroSection && heroSection.contains(element)) {
            // 약간의 지연 후 애니메이션 시작 (페이지 로드 후)
            setTimeout(() => {
                element.classList.add('animate');
            }, 100);
        } else {
            observer.observe(element);
        }
    });

    // 리사이즈 시 옵션 업데이트
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // 리사이즈 후에도 애니메이션이 작동하도록 재초기화
            const newIsMobile = window.innerWidth <= 768;
            if (newIsMobile !== isMobile) {
                // 옵션이 변경된 경우 재초기화는 필요 없지만, 
                // 이미 애니메이션이 적용되지 않은 요소들을 다시 관찰
                animatedElements.forEach(element => {
                    if (!element.classList.contains('animate')) {
                        observer.observe(element);
                    }
                });
            }
        }, 250);
    });
}
