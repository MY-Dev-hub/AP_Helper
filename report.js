// 보고서 생성 JavaScript

// 질문 텍스트 매핑
const questionTexts = {
    // 인터뷰 정보
    'interviewName': '인터뷰 이름',
    
    // 메인1: 핵연료주기 R&D
    'q0-main': '이 활동이 핵연료 주기 관련 연구 개발과 관련이 있습니까?',
    'q0-1': '이 연구 개발 활동이 핵물질을 포함합니까?',
    'q0-2': '이 연구 개발 활동이 국가에 의해 승인되었거나, 통제되거나, 국가를 대신하여 수행되거나, 부분적으로 또는 전체적으로 국가의 자금 지원을 받았습니까?',
    'q0-3': '이 연구 개발 활동이 농축, 사용후핵연료 재처리, 또는 관련 폐기물의 처리와 구체적으로 관련이 있습니까?',
    
    // 메인2: 건물 및 부지
    'q1': '이 활동이 원자력 활동에 사용되거나 사용될 예정인 건물 또는 부지와 관련이 있습니까?',
    
    // 메인3: 제조, 조립 및 건설
    'q2': '이 활동이 핵연료 주기 관련 제조, 조립 또는 건설 활동과 관련이 있습니까?',
    
    // 메인4: 광산 및 농축 플랜트
    'q13': '이 활동이 우라늄/토륨 채광 또는 농축과 관련이 있습니까?',
    
    // 메인5: 핵원료물질
    'q14': '이 활동이나 장소가 핵연료 제조나 동위원소 농축에 적합한 조성과 순도에 도달하지 않은 핵원료물질을 사용, 저장, 수출, 수입 또는 보유하거나 관련됩니까?',
    'q14-1': '이러한 핵원료물질이 이 장소에 있습니까? (핵 또는 비핵 용도 여부 무관)',
    'q14-2': '이 활동이나 장소가 이러한 핵원료물질을 비핵 목적으로 국가 밖으로 수출한 적이 있습니까?',
    'q14-3': '이 활동이나 장소가 이러한 핵원료물질을 비핵 목적으로 국가 안으로 수입한 적이 있습니까?',
    
    // 메인6: 안전조치 면제 핵물질
    'q22': '이 활동이 포괄적 안전조치협정에 따라 안전조치에서 특별히 면제된 물질을 다룬 적이 있습니까?',
    'q22-1': '이 활동이 Article 37에 따라 안전조치에서 면제된 핵물질을 사용, 저장 또는 보유하거나 관련됩니까?',
    'q22-2': '이 활동이 Article 36(b)에 따라 안전조치에서 면제된 핵물질을 사용, 저장 또는 보유하거나 관련됩니까?',
    'q22-2-1': 'Article 36(b) 면제 핵물질이 비핵 최종 사용 형태입니까?',
    'q22-2-1-1': '이러한 Article 36(b) 면제 물질의 양이 Article 37에 명시된 수량을 초과합니까?',
    
    // 메인7: 중·고준위 폐기물
    'q28': '이 활동이 Article 11에 따라 안전조치가 종료된 고준위 폐기물을 사용, 저장 또는 추가 처리합니까?',
    
    // 메인8: 수출
    'q35': '이 활동이 핵연료 주기 관련 장비 또는 물질을 국가 밖으로 수출하는 것과 관련이 있습니까?',
    
    // 메인9: 10개년 계획
    'q36': '향후 10년간 핵연료 주기 개발 또는 R&D와 관련된 계획이 있습니까?'
};

// 섹션 구조
const sections = [
    { title: '1. 핵연료주기 연구 및 개발', questions: ['q0-main', 'q0-1', 'q0-2', 'q0-3'] },
    { title: '2. 건물 및 부지', questions: ['q1'] },
    { title: '3. 제조, 조립 및 건설', questions: ['q2'] },
    { title: '4. 광산 및 농축 플랜트', questions: ['q13'] },
    { title: '5. 핵원료물질', questions: ['q14', 'q14-1', 'q14-2', 'q14-3'] },
    { title: '6. 안전조치 면제 핵물질', questions: ['q22', 'q22-1', 'q22-2', 'q22-2-1', 'q22-2-1-1'] },
    { title: '7. 중·고준위 폐기물', questions: ['q28'] },
    { title: '8. 수출', questions: ['q35'] },
    { title: '9. 10개년 계획', questions: ['q36'] }
];

// 페이지 로드 시 보고서 생성
document.addEventListener('DOMContentLoaded', function() {
    generateReport();
});

function generateReport() {
    // localStorage에서 데이터 가져오기
    const currentData = localStorage.getItem('currentInterview');
    
    if (!currentData) {
        alert('평가서 데이터를 찾을 수 없습니다.\n평가서를 먼저 작성해주세요.');
        window.location.href = 'interview.html';
        return;
    }
    
    try {
        const data = JSON.parse(currentData);
        
        // 평가서 제목
        const interviewName = data.interviewName || '(제목 없음)';
        document.getElementById('reportInterviewName').textContent = interviewName;
        
        // 타임스탬프
        const timestamp = data.timestamp ? new Date(data.timestamp) : new Date();
        document.getElementById('reportTimestamp').textContent = formatDateTime(timestamp);
        
        // 질문 및 답변 생성
        generateQAContent(data.answers);
        
    } catch (error) {
        console.error('보고서 생성 오류:', error);
        alert('보고서 생성 중 오류가 발생했습니다.');
        window.location.href = 'interview.html';
    }
}

function generateQAContent(answers) {
    const contentDiv = document.getElementById('reportContent');
    contentDiv.innerHTML = '';
    
    sections.forEach(section => {
        // 이 섹션에 답변이 있는지 확인
        const hasAnswers = section.questions.some(q => answers[q] !== undefined);
        
        if (hasAnswers) {
            const sectionDiv = document.createElement('div');
            sectionDiv.className = 'report-section';
            
            // 섹션 제목
            const titleDiv = document.createElement('div');
            titleDiv.className = 'section-number';
            titleDiv.textContent = section.title;
            sectionDiv.appendChild(titleDiv);
            
            // 질문들을 테이블로 생성
            section.questions.forEach(questionId => {
                const answer = answers[questionId];
                
                if (answer !== undefined) {
                    const qaDiv = document.createElement('div');
                    qaDiv.className = 'qa-item';
                    
                    // 테이블 생성
                    const table = document.createElement('table');
                    table.className = 'qa-table';
                    
                    const tr = document.createElement('tr');
                    
                    // 질문 셀
                    const questionTd = document.createElement('td');
                    questionTd.className = 'question-cell';
                    questionTd.textContent = 'Q: ' + (questionTexts[questionId] || questionId);
                    tr.appendChild(questionTd);
                    
                    // 답변 셀
                    const answerTd = document.createElement('td');
                    answerTd.className = 'answer-cell';
                    answerTd.textContent = formatAnswer(answer);
                    tr.appendChild(answerTd);
                    
                    table.appendChild(tr);
                    qaDiv.appendChild(table);
                    sectionDiv.appendChild(qaDiv);
                }
            });
            
            contentDiv.appendChild(sectionDiv);
        }
    });
    
    // 답변이 하나도 없으면
    if (contentDiv.innerHTML === '') {
        contentDiv.innerHTML = '<p class="no-answer">답변된 질문이 없습니다.</p>';
    }
}

function formatAnswer(answer) {
    if (answer === 'yes') return '예';
    if (answer === 'no') return '아니오';
    if (Array.isArray(answer)) return answer.join(', ');
    return String(answer);
}

function formatDateTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}