// AP Declaration Helper - JavaScript

// 메뉴 버튼 클릭 시 사이드바 토글 (모바일)
document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.querySelector('.menu-button');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuButton && sidebar) {
        menuButton.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
});

// Single Activity 평가 시작
function startSingleActivity() {
    console.log('Single Activity 평가를 시작합니다.');
    // 여기에 다음 페이지로 이동하는 코드 추가 예정
    alert('Single Activity 평가 페이지로 이동합니다.');
}

// Multiple Activities 평가 시작
function startMultipleActivities() {
    console.log('Multiple Activities 평가를 시작합니다.');
    // 여기에 다음 페이지로 이동하는 코드 추가 예정
    alert('Multiple Activities 평가 페이지로 이동합니다.');
}

// 저장된 인터뷰 열기
function openSavedInterview() {
    console.log('저장된 평가서를 불러옵니다.');
    // 여기에 파일 선택 다이얼로그 코드 추가 예정
    alert('저장된 평가서 파일을 선택해주세요.');
}

console.log('AP Declaration Helper loaded successfully!');
// 모달 열기
function openLoadModal() {
    const modal = document.getElementById('loadModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// 모달 닫기
function closeLoadModal() {
    const modal = document.getElementById('loadModal');
    if (modal) {
        modal.classList.remove('active');
        // 파일 입력 초기화
        const fileInput = document.getElementById('fileInput');
        if (fileInput) {
            fileInput.value = '';
        }
    }
}

// 선택된 파일 불러오기
function loadSelectedFile() {
    const fileInput = document.getElementById('fileInput');
    
    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
        alert('파일을 선택해주세요.');
        return;
    }
    
    const file = fileInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // 데이터를 localStorage에 저장 (interview.html에서 복원)
            localStorage.setItem('loadedInterview', e.target.result);
            
            // interview.html로 이동
            window.location.href = 'interview.html';
            
        } catch (error) {
            console.error('파일 읽기 오류:', error);
            alert('유효하지 않은 평가서 파일입니다.');
        }
    };
    
    reader.onerror = function() {
        alert('파일을 읽는 중 오류가 발생했습니다.');
    };
    
    reader.readAsText(file);
}

// 모달 외부 클릭 시 닫기
document.addEventListener('click', function(e) {
    const modal = document.getElementById('loadModal');
    if (modal && e.target === modal) {
        closeLoadModal();
    }
});

// 페이지 로드 시 진행 중 인터뷰 확인
document.addEventListener('DOMContentLoaded', function() {
    checkInProgressInterview();
});

// 진행 중 인터뷰 확인
function checkInProgressInterview() {
    try {
        // localStorage에 임시 저장된 평가서 데이터 확인
        const tempData = localStorage.getItem('currentInterview');
        
        if (tempData) {
            const data = JSON.parse(tempData);
            
            // 답변이 하나라도 있으면 진행 중으로 판단
            if (data.answers && Object.keys(data.answers).length > 0) {
                const banner = document.getElementById('resumeBanner');
                if (banner) {
                    banner.classList.add('active');
                }
            }
        }
    } catch (error) {
        console.error('진행 중 인터뷰 확인 오류:', error);
    }
}

// 이어서 작성하기
function resumeInterview() {
    window.location.href = 'interview.html';
}

// 새로운 인터뷰 시작
function startNewInterview() {
    // 진행 중인 평가서가 있으면 확인
    const currentData = localStorage.getItem('currentInterview');
    
    if (currentData) {
        if (confirm('진행 중인 평가서가 있습니다.\n\n새로운 평가서를 시작하면 기존 데이터가 삭제됩니다.\n계속하시겠습니까?')) {
            localStorage.removeItem('currentInterview');
            window.location.href = 'interview.html';
        }
    } else {
        window.location.href = 'interview.html';
    }
}
// 도움말 드롭다운 메뉴 토글
function toggleHelpMenu(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropdown = document.getElementById('helpDropdown');
    const toggle = event.currentTarget;
    
    if (dropdown) {
        dropdown.classList.toggle('active');
        toggle.classList.toggle('active');
    }
}

// 문서 클릭 시 드롭다운 닫기
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('helpDropdown');
    const helpWrapper = document.querySelector('.help-menu-wrapper');
    
    if (dropdown && helpWrapper && !helpWrapper.contains(event.target)) {
        dropdown.classList.remove('active');
        const toggle = document.querySelector('.help-menu-toggle');
        if (toggle) toggle.classList.remove('active');
    }
});