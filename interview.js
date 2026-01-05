// 인터뷰 페이지 JavaScript

// 답변 저장용 객체
let interviewData = {
    activityType: 'single',
    answers: {},
    timestamp: new Date()
};

// 각 섹션별 질문 정의 (왼쪽 메뉴 구조)
const sections = {
    'interview-info': { 
        name: '인터뷰 정보', 
        questions: ['q0'] 
    },
    'buildings': { 
        name: '건물 및 부지', 
        questions: ['q1'] 
    },
    'manufacturing': { 
        name: '제조, 조립 및 건설', 
        questions: ['q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12'] 
    },
    'mines': { 
        name: '광산 및 농축 플랜트', 
        questions: ['q13'] 
    },
    'source-material': { 
        name: '선원 물질', 
        questions: ['q14', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21'] 
    },
    'exempted-material': { 
        name: '안전조치에서 면제된 핵물질', 
        questions: ['q22', 'q23', 'q24', 'q25', 'q26', 'q27'] 
    },
    'waste': { 
        name: '중준위 및 고준위 폐기물', 
        questions: ['q28', 'q29'] 
    },
    'exports': { 
        name: '수출', 
        questions: ['q30', 'q31', 'q32', 'q33', 'q34', 'q35'] 
    },
    'ten-year-plans': { 
        name: '10개년 계획', 
        questions: ['q36'] 
    }
};

// 라디오 버튼 변경 감지
document.addEventListener('DOMContentLoaded', function() {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            // 답변 저장
            interviewData.answers[this.name] = this.value;
            console.log('답변 저장됨:', this.name, '=', this.value);
            
            // localStorage에 자동 저장 (진행 중 상태 유지)
            saveToLocalStorage();
            
            // 서브 질문 순차 활성화 처리
            handleSubQuestionActivation(this);
            
            // 진행 상황 업데이트
            updateProgress();
            
            // 결과 즉시 업데이트
            updateResults();
            
            // 미완료 목록 업데이트
            updateIncompleteList();
        });
    });
    
    // 체크박스 변경 감지
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (!interviewData.answers[this.name]) {
                interviewData.answers[this.name] = [];
            }
            
            if (this.checked) {
                interviewData.answers[this.name].push(this.value);
            } else {
                const index = interviewData.answers[this.name].indexOf(this.value);
                if (index > -1) {
                    interviewData.answers[this.name].splice(index, 1);
                }
            }
            
            console.log('체크박스 상태:', this.name, '=', interviewData.answers[this.name]);
            
            // localStorage에 자동 저장
            saveToLocalStorage();
            
            // 결과 업데이트
            updateResults();
            updateIncompleteList();
        });
    });
    
    // 초기 상태 설정
    updateResults();
    updateIncompleteList();
    initializeSubQuestions();
});

// 메인 질문 (q0-main) 변경 처리
function handleMainQuestionChange(radio) {
    const value = radio.value;
    
    // 서브 질문들 가져오기
    const subQuestions = document.querySelectorAll('.sub-question[data-parent="q0-main"]');
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(i)', '2.b.(i)'];
    
    if (value === 'yes') {
        // Yes 선택 -> 첫 번째 서브 질문만 활성화
        if (subQuestions.length > 0) {
            enableSubQuestion(subQuestions[0]);
        }
        // 나머지는 비활성화
        for (let i = 1; i < subQuestions.length; i++) {
            disableSubQuestion(subQuestions[i]);
        }
        // 
        // 이 질문 관련 결과만 초기화
        clearSpecificResults(managedClauses);
    } else if (value === 'no') {
        // No 선택 -> 모든 서브 질문 비활성화
        subQuestions.forEach(sq => disableSubQuestion(sq));
        
        // 이 질문 관련 결과만 초기화
        clearSpecificResults(managedClauses);
        
        // 신고 불필요: 2.a.(i), 2.b.(i)
        setFinalResult('unlikely', ['2.a.(i)', '2.b.(i)']);
    }
    
    // 답변 저장
    interviewData.answers['q0-main'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 서브 질문 순차 활성화 처리
function handleSubQuestionActivation(radio) {
    const questionName = radio.name;
    const value = radio.value;
    
    const subQuestion2 = document.querySelector('.sub-question[data-parent="q0-main"][data-sub-level="2"]');
    const subQuestion3 = document.querySelector('.sub-question[data-parent="q0-main"][data-sub-level="3"]');
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(i)', '2.b.(i)'];
    
    // 서브1 (q0-1) 답변 처리
    if (questionName === 'q0-1') {
        clearSpecificResults(managedClauses); // 관련 결과만 초기화
        if (value === 'yes') {
            // 서브1 Yes → 종료 (신고불필요: 2.a.(i), 2.b.(i))
            disableSubQuestion(subQuestion2);
            disableSubQuestion(subQuestion3);
            setFinalResult('unlikely', ['2.a.(i)', '2.b.(i)']);
        } else if (value === 'no') {
            // 서브1 No → 서브2 활성화
            enableSubQuestion(subQuestion2);
            disableSubQuestion(subQuestion3);
        }
    }
    
    // 서브2 (q0-2) 답변 처리
    if (questionName === 'q0-2') {
        clearSpecificResults(managedClauses); // 관련 결과만 초기화
        if (value === 'yes') {
            // 서브2 Yes → 종료 (신고가능: 2.a.(i), 신고불필요: 2.b.(i))
            disableSubQuestion(subQuestion3);
            setFinalResult('likely', ['2.a.(i)']);
            setFinalResult('unlikely', ['2.b.(i)']);
        } else if (value === 'no') {
            // 서브2 No → 서브3 활성화
            enableSubQuestion(subQuestion3);
        }
    }
    
    // 서브3 (q0-3) 답변 처리
    if (questionName === 'q0-3') {
        clearSpecificResults(managedClauses); // 관련 결과만 초기화
        if (value === 'yes') {
            // 서브3 Yes → 종료 (신고가능: 2.b.(i), 신고불필요: 2.a.(i))
            setFinalResult('likely', ['2.b.(i)']);
            setFinalResult('unlikely', ['2.a.(i)']);
        } else if (value === 'no') {
            // 서브3 No → 종료 (신고불필요: 2.a.(i), 2.b.(i))
            setFinalResult('unlikely', ['2.a.(i)', '2.b.(i)']);
        }
    }
}

// 건물 및 부지 질문 (q1) 처리
function handleBuildingsQuestion(radio) {
    const value = radio.value;
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(iii)'];
    
    // 이 질문 관련 결과만 초기화
    clearSpecificResults(managedClauses);
    
    if (value === 'yes') {
        // Yes → 신고 대상: 2.a.(iii)
        setFinalResult('likely', ['2.a.(iii)']);
    } else if (value === 'no') {
        // No → 신고 불필요: 2.a.(iii)
        setFinalResult('unlikely', ['2.a.(iii)']);
    }
    
    // 답변 저장
    interviewData.answers['q1'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 제조, 조립 및 건설 질문 (q2) 처리
function handleManufacturingQuestion(radio) {
    const value = radio.value;
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(iv)'];
    
    // 이 질문 관련 결과만 초기화
    clearSpecificResults(managedClauses);
    
    if (value === 'yes') {
        // Yes → 신고 대상: 2.a.(iv)
        setFinalResult('likely', ['2.a.(iv)']);
    } else if (value === 'no') {
        // No → 신고 불필요: 2.a.(iv)
        setFinalResult('unlikely', ['2.a.(iv)']);
    }
    
    // 답변 저장
    interviewData.answers['q2'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 광산 및 농축 플랜트 질문 (q13) 처리
function handleMinesQuestion(radio) {
    const value = radio.value;
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(v)'];
    
    // 이 질문 관련 결과만 초기화
    clearSpecificResults(managedClauses);
    
    if (value === 'yes') {
        // Yes → 신고 대상: 2.a.(v)
        setFinalResult('likely', ['2.a.(v)']);
    } else if (value === 'no') {
        // No → 신고 불필요: 2.a.(v)
        setFinalResult('unlikely', ['2.a.(v)']);
    }
    
    // 답변 저장
    interviewData.answers['q13'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 핵원료물질 메인 질문 (q14) 처리
function handleSourceMaterialMainQuestion(radio) {
    const value = radio.value;
    
    // 서브 질문들 가져오기
    const subQuestion1 = document.querySelector('.sub-question[data-parent="q14"][data-sub-level="1"]');
    const subQuestion2 = document.querySelector('.sub-question[data-parent="q14"][data-sub-level="2"]');
    const subQuestion3 = document.querySelector('.sub-question[data-parent="q14"][data-sub-level="3"]');
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(vi)', '2.a.(vi)(a)', '2.a.(vi)(b)', '2.a.(vi)(c)'];
    
    if (value === 'yes') {
        // Yes 선택 -> 첫 번째 서브 질문만 활성화
        enableSubQuestion(subQuestion1);
        disableSubQuestion(subQuestion2);
        disableSubQuestion(subQuestion3);
        
        // 이 질문 관련 결과만 초기화
        clearSpecificResults(managedClauses);
    } else if (value === 'no') {
        // No 선택 -> 모든 서브 질문 비활성화
        disableSubQuestion(subQuestion1);
        disableSubQuestion(subQuestion2);
        disableSubQuestion(subQuestion3);
        
        // 이 질문 관련 결과만 초기화
        clearSpecificResults(managedClauses);
        
        // 신고 불필요: 2.a.(vi)
        setFinalResult('unlikely', ['2.a.(vi)']);
    }
    
    // 답변 저장
    interviewData.answers['q14'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 핵원료물질 서브 질문 처리
function handleSourceMaterialSubQuestion(radio) {
    const questionName = radio.name;
    const value = radio.value;
    
    const subQuestion2 = document.querySelector('.sub-question[data-parent="q14"][data-sub-level="2"]');
    const subQuestion3 = document.querySelector('.sub-question[data-parent="q14"][data-sub-level="3"]');
    
    // 서브1 (q14-1) 답변 처리
    if (questionName === 'q14-1') {
        clearSpecificResults(['2.a.(vi)(a)']); // 관련 결과만 초기화
        if (value === 'yes') {
            setFinalResult('likely', ['2.a.(vi)(a)']);
        } else if (value === 'no') {
            setFinalResult('unlikely', ['2.a.(vi)(a)']);
        }
        // 답변 후 서브2 활성화
        enableSubQuestion(subQuestion2);
    }
    
    // 서브2 (q14-2) 답변 처리
    if (questionName === 'q14-2') {
        clearSpecificResults(['2.a.(vi)(b)']); // 관련 결과만 초기화
        if (value === 'yes') {
            setFinalResult('likely', ['2.a.(vi)(b)']);
        } else if (value === 'no') {
            setFinalResult('unlikely', ['2.a.(vi)(b)']);
        }
        // 답변 후 서브3 활성화
        enableSubQuestion(subQuestion3);
    }
    
    // 서브3 (q14-3) 답변 처리
    if (questionName === 'q14-3') {
        clearSpecificResults(['2.a.(vi)(c)']); // 관련 결과만 초기화
        if (value === 'yes') {
            setFinalResult('likely', ['2.a.(vi)(c)']);
        } else if (value === 'no') {
            setFinalResult('unlikely', ['2.a.(vi)(c)']);
        }
        // 마지막 서브질문 완료: 2.a.(vi) 미완료에서 제거
        // (실제로는 updateIncompleteList에서 자동으로 처리됨)
    }
    
    // 답변 저장
    interviewData.answers[questionName] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 안전조치 면제 핵물질 메인 질문 (q22) 처리
function handleExemptedMaterialMainQuestion(radio) {
    const value = radio.value;
    
    // 서브 질문들 가져오기
    const subQuestion1 = document.querySelector('.sub-question[data-parent="q22"][data-sub-level="1"]');
    const subQuestion2 = document.querySelector('.sub-question[data-parent="q22"][data-sub-level="2"]');
    const subQuestion21 = document.querySelector('.sub-question[data-parent="q22-2"][data-sub-level="2-1"]');
    const subQuestion211 = document.querySelector('.sub-question[data-parent="q22-2-1"][data-sub-level="2-1-1"]');
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(vii)', '2.a.(vii)(a)', '2.a.(vii)(b)'];
    
    if (value === 'yes') {
        // Yes 선택 -> 첫 번째 서브 질문만 활성화
        enableSubQuestion(subQuestion1);
        disableSubQuestion(subQuestion2);
        disableSubQuestion(subQuestion21);
        disableSubQuestion(subQuestion211);
        
        // 이 질문 관련 결과만 초기화
        clearSpecificResults(managedClauses);
    } else if (value === 'no') {
        // No 선택 -> 모든 서브 질문 비활성화
        disableSubQuestion(subQuestion1);
        disableSubQuestion(subQuestion2);
        disableSubQuestion(subQuestion21);
        disableSubQuestion(subQuestion211);
        
        // 이 질문 관련 결과만 초기화
        clearSpecificResults(managedClauses);
        
        // 신고 불필요: 2.a.(vii)
        setFinalResult('unlikely', ['2.a.(vii)']);
    }
    
    // 답변 저장
    interviewData.answers['q22'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 안전조치 면제 핵물질 서브 질문 처리
function handleExemptedMaterialSubQuestion(radio) {
    const questionName = radio.name;
    const value = radio.value;
    
    const subQuestion2 = document.querySelector('.sub-question[data-parent="q22"][data-sub-level="2"]');
    const subQuestion21 = document.querySelector('.sub-question[data-parent="q22-2"][data-sub-level="2-1"]');
    const subQuestion211 = document.querySelector('.sub-question[data-parent="q22-2-1"][data-sub-level="2-1-1"]');
    
    // 서브6-1 (q22-1) 답변 처리 - 2.a.(vii)(a) 결정
    if (questionName === 'q22-1') {
        clearSpecificResults(['2.a.(vii)(a)']);
        if (value === 'yes') {
            setFinalResult('likely', ['2.a.(vii)(a)']);
        } else if (value === 'no') {
            setFinalResult('unlikely', ['2.a.(vii)(a)']);
        }
        // 답변 후 서브6-2 활성화
        enableSubQuestion(subQuestion2);
    }
    
    // 서브6-2 (q22-2) 답변 처리 - 분기 시작
    if (questionName === 'q22-2') {
        clearSpecificResults(['2.a.(vii)(b)']);
        if (value === 'no') {
            // No → 신고불필요: 2.a.(vii)(b) [종료]
            setFinalResult('unlikely', ['2.a.(vii)(b)']);
            disableSubQuestion(subQuestion21);
            disableSubQuestion(subQuestion211);
        } else if (value === 'yes') {
            // Yes → 서브6-2-1 활성화 (아직 아무것도 결정 안 됨)
            enableSubQuestion(subQuestion21);
            disableSubQuestion(subQuestion211);
        }
    }
    
    // 서브6-2-1 (q22-2-1) 답변 처리 - 분기
    if (questionName === 'q22-2-1') {
        clearSpecificResults(['2.a.(vii)(b)']);
        if (value === 'yes') {
            // Yes → 신고불필요: 2.a.(vii)(b) [종료, 6-2-1-1은 비활성화 유지]
            setFinalResult('unlikely', ['2.a.(vii)(b)']);
            disableSubQuestion(subQuestion211);
        } else if (value === 'no') {
            // No → 서브6-2-1-1 활성화
            enableSubQuestion(subQuestion211);
        }
    }
    
    // 서브6-2-1-1 (q22-2-1-1) 답변 처리 - 2.a.(vii)(b) 최종 결정
    if (questionName === 'q22-2-1-1') {
        clearSpecificResults(['2.a.(vii)(b)']);
        if (value === 'yes') {
            setFinalResult('likely', ['2.a.(vii)(b)']);
        } else if (value === 'no') {
            setFinalResult('unlikely', ['2.a.(vii)(b)']);
        }
    }
    
    // 답변 저장
    interviewData.answers[questionName] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 중·고준위 폐기물 질문 (q28) 처리
function handleWasteQuestion(radio) {
    const value = radio.value;
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(viii)'];
    
    // 이 질문 관련 결과만 초기화
    clearSpecificResults(managedClauses);
    
    if (value === 'yes') {
        // Yes → 신고 대상: 2.a.(viii)
        setFinalResult('likely', ['2.a.(viii)']);
    } else if (value === 'no') {
        // No → 신고 불필요: 2.a.(viii)
        setFinalResult('unlikely', ['2.a.(viii)']);
    }
    
    // 답변 저장
    interviewData.answers['q28'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 수출 질문 (q35) 처리
function handleExportsQuestion(radio) {
    const value = radio.value;
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(ix)'];
    
    // 이 질문 관련 결과만 초기화
    clearSpecificResults(managedClauses);
    
    if (value === 'yes') {
        // Yes → 신고 대상: 2.a.(ix)
        setFinalResult('likely', ['2.a.(ix)']);
    } else if (value === 'no') {
        // No → 신고 불필요: 2.a.(ix)
        setFinalResult('unlikely', ['2.a.(ix)']);
    }
    
    // 답변 저장
    interviewData.answers['q35'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 10개년 계획 질문 (q36) 처리
function handleTenYearPlansQuestion(radio) {
    const value = radio.value;
    
    // 이 질문이 관리하는 조항들
    const managedClauses = ['2.a.(x)'];
    
    // 이 질문 관련 결과만 초기화
    clearSpecificResults(managedClauses);
    
    if (value === 'yes') {
        // Yes → 신고 대상: 2.a.(x)
        setFinalResult('likely', ['2.a.(x)']);
    } else if (value === 'no') {
        // No → 신고 불필요: 2.a.(x)
        setFinalResult('unlikely', ['2.a.(x)']);
    }
    
    // 답변 저장
    interviewData.answers['q36'] = value;
    
    // 결과 업데이트
    updateResults();
    updateIncompleteList();
}

// 특정 조항들만 결과에서 제거
function clearSpecificResults(clauses) {
    removeFromList('likelyList', clauses);
    removeFromList('unlikelyList', clauses);
}

// 리스트에서 항목 제거
function removeFromList(listId, clauses) {
    const list = document.getElementById(listId);
    if (!list) return;
    
    const items = list.querySelectorAll('li');
    items.forEach(item => {
        if (clauses.includes(item.textContent.trim())) {
            item.remove();
        }
    });
}

// 최종 결과 설정
function setFinalResult(type, clauses) {
    if (type === 'likely') {
        // 신고 대상 항목 목록에 추가
        addToLikelyList(clauses);

        // 신고 대상 팝업 표시
        const clauseText = clauses.join(', ');
        alert(`🔴 신고 대상 항목\n\n조항: ${clauseText}\n\n⚠️ ANSIM으로 접속해서 신고하십시오.`);
    
    } else if (type === 'unlikely') {
        // 신고 불필요 항목 목록에 추가
        addToUnlikelyList(clauses);
    }
}

// 신고 대상 항목 목록에 추가
function addToLikelyList(clauses) {
    const likelyList = document.getElementById("likelyList");
    if (!likelyList) return;
    
    // 기존 항목 유지하면서 새 항목 추가
    const existingClauses = Array.from(likelyList.querySelectorAll("li")).map(li => li.textContent.trim());
    
    clauses.forEach(clause => {
        if (!existingClauses.includes(clause)) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#";
            a.className = "link";
            a.textContent = clause;
            a.addEventListener("click", function(e) {
                e.preventDefault();
                const articleId = clause.replace(/\./g, "").replace(/\(/g, "-").replace(/\)/g, "");
                window.location.href = `help.html#article-${articleId.toLowerCase()}`;
            });
            li.appendChild(a);
            likelyList.appendChild(li);
        }
    });
}

// 서브 질문 활성화
function enableSubQuestion(element) {
    if (!element) return;
    
    element.classList.remove('disabled');
    element.classList.add('enabled');
    
    // 체크박스 아이콘 변경
    const checkbox = element.querySelector('.checkbox');
    if (checkbox) checkbox.textContent = '☑';
    
    // label 활성화
    const label = element.querySelector('label');
    if (label) label.classList.remove('disabled-label');
    
    // 라디오 버튼 활성화
    const radios = element.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => radio.disabled = false);
}

// 서브 질문 비활성화
function disableSubQuestion(element) {
    if (!element) return;
    
    element.classList.add('disabled');
    element.classList.remove('enabled');
    
    // 체크박스 아이콘 변경
    const checkbox = element.querySelector('.checkbox');
    if (checkbox) checkbox.textContent = '☐';
    
    // label 비활성화
    const label = element.querySelector('label');
    if (label) label.classList.add('disabled-label');
    
    // 라디오 버튼 비활성화 및 선택 해제
    const radios = element.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => {
        radio.disabled = true;
        radio.checked = false;
    });
    
    // 답변 데이터에서도 제거
    const radioName = element.querySelector('input[type="radio"]')?.name;
    if (radioName && interviewData.answers[radioName]) {
        delete interviewData.answers[radioName];
    }
}

// 초기 서브 질문 비활성화
function initializeSubQuestions() {
    const subQuestions = document.querySelectorAll('.sub-question');
    subQuestions.forEach(sq => {
        disableSubQuestion(sq);
    });
}

// 신고 불필요 항목 목록에 추가 (누적 방식)
function addToUnlikelyList(clauses) {
    const unlikelyList = document.getElementById("unlikelyList");
    if (!unlikelyList) return;
    
    // 기존 항목들 가져오기
    const existingClauses = Array.from(unlikelyList.querySelectorAll("li"))
        .map(li => li.textContent.trim());
    
    clauses.forEach(clause => {
        // 이미 있으면 추가 안 함
        if (!existingClauses.includes(clause)) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#";
            a.className = "link";
            a.textContent = clause;
            a.addEventListener("click", function(e) {
                e.preventDefault();
                const articleId = clause.replace(/\./g, "").replace(/\(/g, "-").replace(/\)/g, "");
                window.location.href = `help.html#article-${articleId.toLowerCase()}`;
            });
            li.appendChild(a);
            unlikelyList.appendChild(li);
        }
    });
    
    // 미완료 목록에서 제거
    removeFromIncompleteList(clauses);
}

// 미완료 목록에서 항목 제거
function removeFromIncompleteList(clauses) {
    const incompleteList = document.getElementById('incompleteList');
    if (!incompleteList) return;
    
    const items = incompleteList.querySelectorAll('li');
    items.forEach(item => {
        const link = item.querySelector('a');
        if (link) {
            const clauseAttr = link.getAttribute('data-clause');
            if (clauses.includes(clauseAttr)) {
                item.remove();
            }
        }
    });
}

// 진행 상황 업데이트
function updateProgress() {
    const totalQuestions = document.querySelectorAll('input[type="radio"]').length / 2; // Yes/No 2개씩
    const answeredQuestions = Object.keys(interviewData.answers).filter(key => !Array.isArray(interviewData.answers[key])).length;
    const progress = totalQuestions > 0 ? (answeredQuestions / totalQuestions * 100).toFixed(0) : 0;
    
    console.log(`진행률: ${progress}% (${answeredQuestions}/${totalQuestions})`);
}

// 결과 실시간 업데이트
function updateResults() {
    // 결과 상태 메시지는 고정된 안내 문구로 유지
    // 동적 업데이트 불필요
    
    // 답변 분석 (통계용)
    let hasYesAnswers = false;
    let hasNoAnswers = false;
    let answeredCount = 0;
    
    Object.keys(interviewData.answers).forEach(key => {
        if (!Array.isArray(interviewData.answers[key])) {
            answeredCount++;
            if (interviewData.answers[key] === 'yes') {
                hasYesAnswers = true;
            } else if (interviewData.answers[key] === 'no') {
                hasNoAnswers = true;
            }
        }
    });
    
    console.log(`답변 수: ${answeredCount}, Yes: ${hasYesAnswers}, No: ${hasNoAnswers}`);
}

// 미완료 목록 업데이트
function updateIncompleteList() {
    const incompleteList = document.getElementById('incompleteList');
    if (!incompleteList) return;
    
    // AP 조항과 질문 매핑
    const apClauses = {
        '2.a.(i)': { questions: ['q0-main'], checkYes: true, name: '핵연료주기 R&D' },
        '2.a.(iii)': { questions: ['q1'], name: '건물 및 부지' },
        '2.a.(iv)': { questions: ['q2'], name: '제조, 조립 및 건설' },
        '2.a.(v)': { questions: ['q13'], name: '광산 및 농축 플랜트' },
        '2.a.(vi)': { questions: ['q14', 'q14-1', 'q14-2', 'q14-3'], requiresAllSubQuestions: true, name: '핵원료물질' },
        '2.a.(vii)': { questions: ['q22', 'q22-1', 'q22-2'], requiresAllSubQuestions: true, name: '안전조치 면제 핵물질' },
        '2.a.(viii)': { questions: ['q28'], name: '중·고준위 폐기물' },
        '2.a.(ix)': { questions: ['q35'], name: '수출' },
        '2.a.(x)': { questions: ['q36'], name: '10개년 계획' },
        '2.b.(i)': { questions: ['q0-main'], checkYes: true, name: '핵연료주기 R&D' }
    };
    
    incompleteList.innerHTML = '';
    
    let hasIncomplete = false;
    
    // 신고 불필요 항목 가져오기
    const unlikelyList = document.getElementById('unlikelyList');
    const unlikelyClauses = unlikelyList ? 
        Array.from(unlikelyList.querySelectorAll('li')).map(li => li.textContent.trim()) : [];
    
    // 각 조항을 확인하여 미완료 항목 표시
    Object.keys(apClauses).forEach(clause => {
        const clauseData = apClauses[clause];
        
        // 신고 불필요 목록에 있으면 스킵
        if (unlikelyClauses.includes(clause)) {
            return;
        }
        
        // 완료 여부 확인
        let isComplete = false;
        
        if (clauseData.checkYes) {
            // q0-main이 yes이면 완료로 간주 (다음 서브 질문으로 이동)
            isComplete = interviewData.answers['q0-main'] === 'yes';
        } else if (clauseData.requiresAllSubQuestions) {
            // 모든 서브질문이 답변되어야 완료 (2.a.(vi), 2.a.(vii) 같은 경우)
            // 메인질문이 No면 완료, Yes면 서브질문 답변 상황에 따라 판단
            const mainQuestion = clauseData.questions[0]; // q14 or q22
            
            if (interviewData.answers[mainQuestion] === 'no') {
                isComplete = true; // No면 바로 완료
            } else if (interviewData.answers[mainQuestion] === 'yes') {
                // 특별 처리: 2.a.(vii)의 복잡한 분기 구조
                if (clause === '2.a.(vii)') {
                    // q22-1은 필수
                    if (!interviewData.answers['q22-1']) {
                        isComplete = false;
                    } else {
                        // q22-2도 필수
                        if (!interviewData.answers['q22-2']) {
                            isComplete = false;
                        } else if (interviewData.answers['q22-2'] === 'no') {
                            isComplete = true; // q22-2가 No면 완료
                        } else if (interviewData.answers['q22-2'] === 'yes') {
                            // q22-2가 Yes면 q22-2-1 확인
                            if (!interviewData.answers['q22-2-1']) {
                                isComplete = false;
                            } else if (interviewData.answers['q22-2-1'] === 'yes') {
                                isComplete = true; // q22-2-1이 Yes면 완료
                            } else if (interviewData.answers['q22-2-1'] === 'no') {
                                // q22-2-1이 No면 q22-2-1-1 확인
                                isComplete = interviewData.answers['q22-2-1-1'] !== undefined;
                            }
                        }
                    }
                } else {
                    // 일반 케이스 (2.a.(vi) 등): 모든 서브질문 답변 필요
                    isComplete = clauseData.questions.every(q => interviewData.answers[q] !== undefined);
                }
            }
        } else {
            isComplete = clauseData.questions.every(q => interviewData.answers[q] !== undefined);
        }
        
        if (!isComplete) {
            hasIncomplete = true;
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            a.className = 'link ap-clause';
            a.setAttribute('data-clause', clause);
            a.textContent = clause;
            a.title = clauseData.name;
            
            // 클릭 이벤트 추가 - 도움말 페이지로 이동
            a.addEventListener("click", function(e) {
                e.preventDefault();
                const articleId = clause.replace(/\./g, "").replace(/\(/g, "-").replace(/\)/g, "");
                window.location.href = `help.html#article-${articleId.toLowerCase()}`;
            });
            
            li.appendChild(a);
            incompleteList.appendChild(li);
        }
    });
    
    if (!hasIncomplete) {
        const li = document.createElement('li');
        li.textContent = '모든 조항 완료!';
        li.style.color = '#28a745';
        li.style.fontWeight = 'bold';
        incompleteList.appendChild(li);
    }
}

// 평가서 완료 여부 확인 (미완료 목록이 비어있는지 체크)
function isInterviewComplete() {
    const incompleteList = document.getElementById("incompleteList");
    if (!incompleteList) return true;
    
    const items = incompleteList.querySelectorAll("li");
    
    // "모든 조항 완료!" 텍스트가 있는지 확인
    for (let item of items) {
        if (item.textContent.includes("모든 조항 완료")) {
            return true;
        }
    }
    
    // 미완료 항목이 있으면 false
    return items.length === 0;
}

// 평가 결과 보기
function showResults() {
    console.log("평가 결과:", interviewData);
    
    // 완료 여부 확인
    if (!isInterviewComplete()) {
        if (!confirm("평가서가 모두 완성되지 않았습니다.\n결과를 미리 보시겠습니까?")) {
            return; // 취소하면 함수 종료
        }
    }
    
    // 평가서 이름 저장
    const nameInput = document.getElementById("interviewName");
    if (nameInput) {
        interviewData.interviewName = nameInput.value;
    }
    
    // localStorage에 저장하고 보고서 페이지로 이동
    saveToLocalStorage();
    window.location.href = "report.html";
}

// 평가서 데이터 파일로 저장
function saveInterview() {
    // 완료 여부 확인
    if (!isInterviewComplete()) {
        if (!confirm("평가서가 완성되지 않았습니다.\n작성 중인 내용으로 저장하시겠습니까?")) {
            return; // 취소하면 함수 종료
        }
    }
    
    // 평가서 이름 저장
    const nameInput = document.getElementById("interviewName");
    if (nameInput) {
        interviewData.interviewName = nameInput.value;
    }
    
    const dataStr = JSON.stringify(interviewData, null, 2);
    const dataBlob = new Blob([dataStr], {type: "application/json"});
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `interview_${Date.now()}.json`;
    link.click();
    
    console.log("평가서 데이터 저장됨");
    alert("평가서가 저장되었습니다!");
}

// 평가서 데이터 불러오기
function loadInterview(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            interviewData = JSON.parse(e.target.result);
            console.log('평가서 데이터 불러옴:', interviewData);
            
            // UI 업데이트
            restoreAnswers();
            updateResults();
            updateIncompleteList();
        } catch (error) {
            console.error('파일 읽기 오류:', error);
            alert('유효하지 않은 평가서 파일입니다.');
        }
    };
    
    reader.readAsText(file);
}

// 저장된 답변 복원
function restoreAnswers() {
    Object.keys(interviewData.answers).forEach(questionName => {
        const answer = interviewData.answers[questionName];
        
        if (Array.isArray(answer)) {
            // 체크박스
            answer.forEach(value => {
                const checkbox = document.querySelector(`input[name="${questionName}"][value="${value}"]`);
                if (checkbox) checkbox.checked = true;
            });
        } else {
            // 라디오 버튼
            const radio = document.querySelector(`input[name="${questionName}"][value="${answer}"]`);
            if (radio) radio.checked = true;
        }
    });
}

// 인터뷰 다시 시작 (메인 페이지로 이동)

// 보고서 미리보기
function previewReport() {
    // 완료 여부 확인
    if (!isInterviewComplete()) {
        if (!confirm("평가서가 모두 완성되지 않았습니다.\n결과를 미리 보시겠습니까?")) {
            return; // 취소하면 함수 종료
        }
    }
    
    // 평가서 이름 저장
    const nameInput = document.getElementById("interviewName");
    if (nameInput) {
        interviewData.interviewName = nameInput.value;
    }
    
    // localStorage에 저장하고 보고서 페이지로 이동
    saveToLocalStorage();
    window.location.href = "report.html";
}
function restartInterview() {
    if (confirm('평가서를 다시 시작하시겠습니까?\n\n현재까지의 모든 답변이 삭제되고 처음 화면으로 돌아갑니다.')) {
        // 데이터 초기화
        interviewData.answers = {};
        interviewData.timestamp = new Date();
        
        // localStorage 클리어
        try {
            localStorage.removeItem('currentInterview');
            localStorage.removeItem('loadedInterview');
        } catch (e) {
            console.error('localStorage 클리어 오류:', e);
        }
        
        // 메인 페이지로 이동
        window.location.href = 'index.html';
    }
}

// 인터뷰 초기화 (현재 페이지에서 답변만 리셋)
function resetInterview() {
    if (confirm('정말 평가서를 초기화하시겠습니까? 모든 답변이 삭제됩니다.')) {
        interviewData.answers = {};
        
        // 모든 입력 초기화
        document.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.checked = false;
        });
        
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });
        
        // 인터뷰 이름 초기화
        const nameInput = document.getElementById('interviewName');
        if (nameInput) {
            nameInput.value = '';
        }
        
        // localStorage 클리어
        try {
            localStorage.removeItem('currentInterview');
        } catch (e) {
            console.error('localStorage 클리어 오류:', e);
        }
        
        // UI 업데이트
        updateResults();
        updateIncompleteList();
        
        console.log('평가서가 초기화되었습니다.');
    }
}

console.log('인터뷰 페이지 JavaScript 로드 완료');
// 페이지 로드 시 저장된 데이터 확인 및 복원
window.addEventListener('DOMContentLoaded', function() {
    const loadedData = localStorage.getItem('loadedInterview');
    
    if (loadedData) {
        try {
            const data = JSON.parse(loadedData);
            
            // 데이터 복원
            interviewData = data;
            
            // UI 복원
            restoreAnswers();
            updateResults();
            updateIncompleteList();
            
            // localStorage 클리어
            localStorage.removeItem('loadedInterview');
            
            console.log('저장된 평가서가 복원되었습니다.');
            
            // 사용자에게 알림 (선택사항)
            alert('저장된 평가서가 성공적으로 불러와졌습니다!');
            
        } catch (error) {
            console.error('데이터 복원 오류:', error);
            localStorage.removeItem('loadedInterview');
        }
    }
});

// 저장된 답변 복원
function restoreAnswers() {
    // 인터뷰 이름 복원
    const nameInput = document.getElementById('interviewName');
    if (nameInput && interviewData.interviewName) {
        nameInput.value = interviewData.interviewName;
    }
    
    Object.keys(interviewData.answers).forEach(questionName => {
        const answer = interviewData.answers[questionName];
        
        if (Array.isArray(answer)) {
            // 체크박스 복원
            answer.forEach(value => {
                const checkbox = document.querySelector(`input[name="${questionName}"][value="${value}"]`);
                if (checkbox) checkbox.checked = true;
            });
        } else {
            // 라디오 버튼 복원
            const radio = document.querySelector(`input[name="${questionName}"][value="${answer}"]`);
            if (radio) {
                radio.checked = true;
                
                // 라디오 버튼의 onchange 이벤트 트리거하여 서브질문 활성화
                const event = new Event('change');
                radio.dispatchEvent(event);
            }
        }
    });
}

// localStorage에 자동 저장
function saveToLocalStorage() {
    try {
        // 인터뷰 이름도 저장
        const nameInput = document.getElementById('interviewName');
        if (nameInput) {
            interviewData.interviewName = nameInput.value;
        }
        
        localStorage.setItem('currentInterview', JSON.stringify(interviewData));
    } catch (error) {
        console.error('localStorage 저장 오류:', error);
    }
}

// 페이지 로드 시 localStorage에서 복원
window.addEventListener('DOMContentLoaded', function() {
    // 먼저 loadedInterview 확인 (파일에서 불러온 경우)
    const loadedData = localStorage.getItem('loadedInterview');
    
    if (loadedData) {
        try {
            const data = JSON.parse(loadedData);
            interviewData = data;
            restoreAnswers();
            updateResults();
            updateIncompleteList();
            localStorage.removeItem('loadedInterview');
            console.log('저장된 파일에서 평가서가 복원되었습니다.');
            return;
        } catch (error) {
            console.error('파일 데이터 복원 오류:', error);
            localStorage.removeItem('loadedInterview');
        }
    }
    
    // 그 다음 currentInterview 확인 (자동 저장된 경우)
    const currentData = localStorage.getItem('currentInterview');
    
    if (currentData) {
        try {
            const data = JSON.parse(currentData);
            interviewData = data;
            restoreAnswers();
            updateResults();
            updateIncompleteList();
            console.log('자동 저장된 평가서가 복원되었습니다.');
        } catch (error) {
            console.error('자동 저장 데이터 복원 오류:', error);
        }
    }
});

// 인터뷰 이름 입력 시에도 저장
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('interviewName');
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            saveToLocalStorage();
        });
    }
});