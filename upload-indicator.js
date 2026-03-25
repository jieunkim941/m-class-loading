/* ============================================
   파일 업로드 로딩 인디케이터

   사용법:
   1. upload-indicator.css 를 <head>에 추가
   2. 이 파일을 <body> 하단에 추가
   3. 아래 HTML을 업로드 영역에 삽입:

   <div class="upload-overlay" id="uploadOverlay">
     <div class="spinner"></div>
     <div class="upload-info">
       <div class="status-text" id="statusText"></div>
       <div class="sub-text" id="subText"></div>
     </div>
   </div>

   4. 기존 업로드 로직에서 아래 함수 호출:
   - uploadIndicator.start(fileName, fileSize)  // 업로드 시작 시
   - uploadIndicator.success()                   // 성공 시
   - uploadIndicator.error(message)              // 실패 시
   ============================================ */

const uploadIndicator = (function () {
  let overlayEl, statusEl, subEl, timer;

  function init() {
    overlayEl = document.getElementById('uploadOverlay');
    statusEl = document.getElementById('statusText');
    subEl = document.getElementById('subText');
  }

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  function start(fileName, fileSize) {
    if (!overlayEl) init();

    // 상태 초기화
    overlayEl.className = 'upload-overlay';
    overlayEl.style.display = 'flex';
    statusEl.textContent = '파일 업로드 중...';
    subEl.textContent = fileName + ' (' + formatSize(fileSize) + ') \u00B7 잠시만 기다려 주세요';

    // 경과 시간 표시
    var startTime = Date.now();
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      var elapsed = Math.floor((Date.now() - startTime) / 1000);
      statusEl.textContent = '파일 업로드 중... (' + elapsed + '초 경과)';
    }, 1000);
  }

  function success(callback) {
    if (!overlayEl) init();
    if (timer) clearInterval(timer);

    overlayEl.className = 'upload-overlay success';
    statusEl.textContent = '업로드 완료!';
    subEl.textContent = '';

    setTimeout(function () {
      overlayEl.style.display = 'none';
      if (typeof callback === 'function') callback();
    }, 1000);
  }

  function error(message) {
    if (!overlayEl) init();
    if (timer) clearInterval(timer);

    overlayEl.className = 'upload-overlay error';
    statusEl.textContent = '업로드 실패';
    subEl.textContent = message || '오류가 발생했습니다. 다시 시도해 주세요.';

    setTimeout(function () {
      overlayEl.style.display = 'none';
    }, 3000);
  }

  function hide() {
    if (!overlayEl) init();
    if (timer) clearInterval(timer);
    overlayEl.style.display = 'none';
  }

  return { start: start, success: success, error: error, hide: hide };
})();
