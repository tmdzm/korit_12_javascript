const chatHistory = document.getElementById("chat-history");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const loadingIndicator = document.getElementById('loading');
const apiKeyModal = document.getElementById('api-key-modal');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');

let GOOGLE_API_KEY = '';

// //1.API 키 저장

// saveKeyBtn.addEventListener('click',() => {
//   const key = apiKeyInput.value.trim();
//   if(key){
//     GOOGLE_API_KEY = key;
//     apiKeyModal.style.display = 'none';
//   } else {
//     alert('API Key를 입력해주세요 !')
//   }
// });

// // 2. 메시지 전송 기능
// async function sendMessage() {
//   const message = userInput.value.trim();

//   if(message === '') return;

//   // 사용자 메세지 화면에 표시
//   appendMessage('user',message);
//   userInput.value = '';//입력창 초기화

//   //로딩 애니메이션 켜기
//   showLoading(true);

//   try{
//     //제미나이 api 호출
//     const clearKey = GOOGLE_API_KEY(trim());
//     const resonse = await fetch(`https://generativelanguage.googleapis.com/vlbeta/modals/gemini-1.5-flash:generateContent?key=
//       ${GOOGLE_API_KEY}` , {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           contents: [{
//             parts: [{text: message}]
//           }]
//         })
//     });

//     const data = await Response.json();

//     // 4) 음영 데이터 확인
//     if(data.candidates && data.candidates[0].content) {
//       const botResponse = data.candidates[0].content.parts[0].text;
//       // appendMessage('bot',)
//     } else {
//       appendMessage('bot','죄송합니다. 오류가 발생했습니다. API Key를 확인하세요');
//       console.log("Error: ",data);
//     }
//   } catch(error){
//     console.log('Fetch error : ',error);
//     appendMessage('bot','네트워크')

//     showLoading(false);
//   }
// }

// function appendMessage(sender, text){
//   const messageDiv = document.createElement('div');
//   messageDiv.classList.add('message');
//   messageDiv.classList.add(sender=='user' ? 'user-message' : 'bot-message');

//   let formattedText = text.replace( /\n/p, '<br');
//   messageDiv.innerText = formattedText;

//   chatHistory.appendChild(messageDiv);
//   // 스크롤 항상 맨 아래
//   chatHistory.scrollTop = chatHistory.scrollHeight;
// }

// //로딩 상태 

// function showLoading(isolating){
//   if(isolating){
//     loadingIndicator.style.display = 'block';
//     chatHistory.scrollTop = chatHistory.scrollHeight;
//   } else {
//     loadingIndicator.style.display = 'none';
//   }
// }

// sendBtn.addEventListener('click',sendMessage);

// userInput.addEventListener('keypress', (e) => {
//   if (e.key === 'Enter') {
//     sendMessage();
//   }
// });


// 1. API 키 저장
saveKeyBtn.addEventListener('click', () => {
  const key = apiKeyInput.value.trim();
  if(key){
    GOOGLE_API_KEY = key;
    apiKeyModal.style.display = 'none';
  } else {
    alert('API Key를 입력해주세요!');
  }
});

// 2. 메시지 전송 기능
async function sendMessage() {
  const message = userInput.value.trim();

  if(message === '') return; // retrun → return 수정

  // 사용자 메시지 화면에 표시
  appendMessage('user', message);
  userInput.value = ''; // 입력창 초기화

  // 로딩 애니메이션 켜기
  showLoading(true);

  try {
    // 제미나이 API 호출
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GOOGLE_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json(); // Response → response 수정

    // 응답 데이터 확인
    if(data.candidates && data.candidates[0].content) {
      const botResponse = data.candidates[0].content.parts[0].text;
      appendMessage('bot', botResponse);
    } else {
      appendMessage('bot', '죄송합니다. 오류가 발생했습니다. API Key를 확인하세요');
      console.log("Error: ", data);
    }
  } catch(error) {
    console.log('Fetch error: ', error);
    appendMessage('bot', '네트워크 오류가 발생했습니다.');
  } finally {
    showLoading(false); // finally로 이동
  }
}

function appendMessage(sender, text) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message');
  messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');

  let formattedText = text.replace(/\n/g, '<br>'); // 정규식 수정
  messageDiv.innerHTML = formattedText; // innerText → innerHTML

  chatHistory.appendChild(messageDiv);
  // 스크롤 항상 맨 아래
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

// 로딩 상태
function showLoading(isLoading) { // isolating → isLoading
  if(isLoading) {
    loadingIndicator.style.display = 'block';
    chatHistory.scrollTop = chatHistory.scrollHeight;
  } else {
    loadingIndicator.style.display = 'none';
  }
}

sendBtn.addEventListener('click', sendMessage); // 쉼표 → 점 수정

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});