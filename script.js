const MOOD_DATA = {
    Simple: {
        font: "'Nanum Gothic', sans-serif",
        color: '#444444',
        description: "가장 보편적이고 읽기 편한 조합입니다. 모든 PPT에 기본적으로 추천합니다."
    },
    Formal: {
        font: "'Noto Serif KR', serif",
        color: '#2C3E50', 
        description: "보고서나 공식적인 발표에 적합한 조합입니다. 신뢰감을 높여줍니다."
    },
    Fun: {
        font: "'Nanum Gothic', sans-serif", // *Nanum Gothic으로 설정되어 있지만, 발표 시 다른 재미있는 폰트를 링크해 보세요!*
        color: '#E74C3C',
        description: "아이디어가 돋보이거나 캐주얼한 주제에 추천합니다. 폰트 굵기를 강조해 보세요."
    }
};

let currentRecommendation = null;

// 폰트 및 색상 추천 및 미리보기 기능
function recommendFonts(mood) {
    const data = MOOD_DATA[mood];
    if (!data) return;

    currentRecommendation = { mood, ...data };
    
    const heading = document.getElementById('preview-heading');
    const body = document.getElementById('preview-body');
    const resultDiv = document.getElementById('recommendation-result');
    
    // UI에 스타일 적용 (폰트 변경 및 색상 변경)
    heading.style.fontFamily = data.font;
    heading.style.color = data.color;
    body.style.fontFamily = data.font;
    
    // 결과 메시지 출력
    resultDiv.innerHTML = `
        <h3>선택 결과: ${mood} 분위기</h3>
        <p><strong>추천 폰트:</strong> ${data.font.split(',')[0]}</p>
        <p><strong>추천 색상:</strong> <span style="color:${data.color};">${data.color}</span></p>
        <p>${data.description}</p>
    `;

    // 선택된 버튼 시각적 피드백
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected'));
    document.querySelector(`[data-mood="${mood}"]`).classList.add('selected');
}

// localStorage 저장 기능
function saveHistory() {
    if (!currentRecommendation) {
        alert("먼저 분위기 버튼을 선택해 주세요!");
        return;
    }

    let history = JSON.parse(localStorage.getItem('fontHistory')) || [];
    
    const savedItem = {
        mood: currentRecommendation.mood,
        font: currentRecommendation.font.split(',')[0],
        color: currentRecommendation.color,
        time: new Date().toLocaleString()
    };

    history.push(savedItem);
    localStorage.setItem('fontHistory', JSON.stringify(history));
    
    alert(`'${currentRecommendation.mood}' 조합이 저장되었습니다!`);
    loadHistory();
}

// localStorage 히스토리 불러오기
function loadHistory() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    
    const history = JSON.parse(localStorage.getItem('fontHistory')) || [];

    if (history.length === 0) {
        historyList.innerHTML = '<li>아직 저장된 조합이 없습니다.</li>';
        return;
    }

    history.reverse().forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>[${item.mood}]</strong> 폰트: ${item.font} / 색상: <span style="color:${item.color};">${item.color}</span>
            <small>(${item.time})</small>
        `;
        historyList.appendChild(li);
    });
}

// 페이지 로드 시 히스토리 로드
window.onload = loadHistory;