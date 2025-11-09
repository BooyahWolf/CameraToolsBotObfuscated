/*CMD
  command: CT.html
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>@CameraToolsBot</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <script src='//libtl.com/sdk.js' data-zone='9481095' data-sdk='show_9481095'></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
  <style>
    .popup {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 1000;
      background: white;
      padding: 24px 30px;
      border-radius: 16px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      text-align: center;
      width: 90%;
      max-width: 450px;
      animation: popIn 0.3s ease-out;
    }

    @keyframes popIn {
      0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
      100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }

    .overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 999;
    }

    .error-popup {
      background-color: #FFEBEE;
      border-left: 4px solid #F44336;
      border-radius: 16px;
    }

    .success-popup {
      background-color: #E8F5E9;
      border-left: 4px solid #4CAF50;
      border-radius: 16px;
    }
    
    .notification {
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(-100px);
      background: #2563eb;
      color: white;
      padding: 10px 30px;
      min-width: 300px;
      max-width: 90%;
      border-radius: 16px;
      z-index: 1001;
      opacity: 0;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .notification.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .notification.hide {
      opacity: 0;
      transform: translateX(-50%) translateY(-100px);
    }

    .profile-photo {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
      background: #e2e8f0;
    }
    
    .sticky-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      backdrop-filter: blur(10px);
      background: rgba(244, 248, 255, 0.95);
      border-bottom: 1px solid rgba(59, 130, 246, 0.1);
      padding: 14px 0;
    }

    .content-with-header {
      padding-top: 80px;
    }

    .content-without-header {
      padding-top: 20px;
    }

    #tick-mark {
      width: 26px;
      height: 26px;
      display: inline-block;
      vertical-align: middle;
      margin-left: 8px;
      position: relative;
      top: -2px;
    }

    .link-section {
        background: #e8f0ff;
        border-radius: 20px;
        padding: 20px;
        margin-bottom: 24px;
        position: relative;
        border: 2px solid;
        transition: box-shadow 0.3s ease-in-out;
    }
    
    .neon-blue {
        border-color: #00BFFF;
        box-shadow: 0 0 5px #00BFFF, 0 0 10px #00BFFF, 0 0 15px #00BFFF, inset 0 0 5px #00BFFF;
    }
    .neon-pink {
        border-color: #FF00FF;
        box-shadow: 0 0 5px #FF00FF, 0 0 10px #FF00FF, 0 0 15px #FF00FF, inset 0 0 5px #FF00FF;
    }
    .neon-green {
        border-color: #39FF14;
        box-shadow: 0 0 5px #39FF14, 0 0 10px #39FF14, 0 0 15px #39FF14, inset 0 0 5px #39FF14;
    }
    .neon-orange {
        border-color: #FFA500;
        box-shadow: 0 0 5px #FFA500, 0 0 10px #FFA500, 0 0 15px #FFA500, inset 0 0 5px #FFA500;
    }
    .neon-red {
        border-color: #FF4500;
        box-shadow: 0 0 5px #FF4500, 0 0 10px #FF4500, 0 0 15px #FF4500, inset 0 0 5px #FF4500;
    }
     .neon-cyan {
        border-color: #00FFFF;
        box-shadow: 0 0 5px #00FFFF, 0 0 10px #00FFFF, 0 0 15px #00FFFF, inset 0 0 5px #00FFFF;
    }

    .link-section .info-icon {
        position: absolute;
        top: 15px;
        right: 15px;
        color: #3b82f6;
        cursor: pointer;
        font-size: 1.2rem;
    }

    .link-section h2 {
        font-size: 1.25rem;
        font-weight: bold;
        margin-bottom: 8px;
    }

    .link-section p {
        font-size: 0.875rem;
        color: #4a5568;
        margin-bottom: 16px;
    }

    .link-input-group {
        display: flex;
        align-items: center;
        background: white;
        border-radius: 8px;
        padding: 8px;
        border: 1px solid #cbd5e0;
        margin-bottom: 8px;
    }

    .link-input-group input {
        flex: 1;
        background: transparent;
        font-size: 0.875rem;
        color: #4a5568;
        outline: none;
        border: none;
    }

   .copy-btn-container {
    margin-bottom: 12px;
}

.copy-btn,
.button-group button {
    background: #2563eb;
    color: white;
    padding: 8px 16px;
    border-radius: 8px;
    width: 100%;
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 600;
    transition: background-color 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
}

.copy-btn:hover {
    background-color: #1d4ed8;
}

.button-group {
    display: flex;
    gap: 8px;
    margin-top: 8px;
}

.button-group button {
    flex: 1;
    background: #3b82f6;
}

.button-group button:hover {
    background-color: #2563eb;
}

    .note-text {
        font-size: 0.75rem;
        color: #e53e3e;
        background-color: #fff5f5;
        padding: 8px 12px;
        border-radius: 8px;
        border-left: 3px solid #e53e3e;
        margin-bottom: 12px;
    }
  </style>
</head>
<body class="bg-[#f4f8ff] font-sans">
  <div id="sticky-header" class="sticky-header hidden">
    <div class="max-w-md mx-auto p-4">
      <h1 class="text-2xl font-bold text-center">
        CameraToolsBot
        <span class="text-blue-500">
          <div id="tick-mark"></div>
        </span>
      </h1>
    </div>
  </div>

  <div id="notification" class="notification">
    <i class="fas fa-check mr-2"></i>
    <span id="notification-text"></span>
  </div>

  <div id="popup-modal" class="popup hidden">
    <div class="flex justify-center mb-4">
      <div id="popup-icon" class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
        <i data-lucide="check-circle" class="w-8 h-8 text-green-600"></i>
      </div>
    </div>
    <h3 id="popup-title" class="text-lg font-bold mb-2"></h3>
    <p id="popup-message" class="text-gray-600 mb-4"></p>
    <button id="close-popup" class="bg-blue-600 text-white px-6 py-2 rounded-lg w-full">OK</button>
  </div>

  <div class="overlay hidden"></div>

  <div class="max-w-md mx-auto" id="content-container">
    <div class="p-4">
      <div class="bg-blue-600 text-white rounded-2xl p-4 mb-4 flex justify-between items-center">
        <div>
          <div class="text-sm">Your ID</div>
          <div id="user-id" class="text-xl font-bold">Loading...</div>
        </div>
        <div class="text-center">
          <div class="text-sm">Version</div>
          <div id="app-version" class="text-xl font-bold">Loading...</div>
        </div>
        <div class="text-right">
          <div class="text-sm">Encoded ID</div>
          <div id="encoded-id" class="text-xl font-bold text-green-400">Loading...</div>
        </div>
      </div>

      <div class="link-section neon-border neon-blue">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fab fa-facebook text-blue-500 mr-2"></i><b>Facebook Login</b></h2>
        <p>Share This Link To The Victim. When He Logs in, you will get his Facebook credentials.</p>
        <p class="note-text">📄 Note: The victim will see a fake Facebook login page</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-facebook-login').value)">
          <input type="text" id="link-facebook-login" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-facebook-login"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-facebook-login" data-original-link-template="facebookLogin"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-facebook-login"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-pink">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fab fa-instagram text-blue-500 mr-2"></i><b>Instagram Login</b></h2>
        <p>Share This Link To The Victim. When He Logs in, you will get his Instagram credentials.</p>
        <p class="note-text">📄 Note: The victim will see a fake Instagram login page</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-instagram-login').value)">
          <input type="text" id="link-instagram-login" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-instagram-login"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-instagram-login" data-original-link-template="instagramLogin"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-instagram-login"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-green">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fab fa-tiktok text-blue-500 mr-2"></i><b>TikTok Login</b></h2>
        <p>Share This Link To The Victim. When He Logs in, you will get his TikTok credentials.</p>
        <p class="note-text">📄 Note: The victim will see a fake TikTok login page</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-tiktok-login').value)">
          <input type="text" id="link-tiktok-login" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-tiktok-login"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-tiktok-login" data-original-link-template="tiktokLogin"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-tiktok-login"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-orange">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fas fa-mobile-alt text-blue-500 mr-2"></i><b>Device Info</b></h2>
        <p>Share This Link To The Victim. When He Visits the URL, you will get some info of his device. [No Permission Required]</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-device-info').value)">
          <input type="text" id="link-device-info" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-device-info"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-device-info" data-original-link-template="deviceInfo"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-device-info"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-red">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fas fa-camera text-blue-500 mr-2"></i><b>Front Camera Photo</b></h2>
        <p>👋🏻 Send the Below link to the person whose Camera 📸 you want to hack and get photos Here automatically using his Front Camera👇🏻</p>
        <p class="note-text">📄 Note: The victim or that person must accept the permission of the camera access by clicking 😊</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-front-camera-photo').value)">
          <input type="text" id="link-front-camera-photo" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-front-camera-photo"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-front-camera-photo" data-original-link-template="frontCameraPhoto"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-front-camera-photo"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-cyan">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fas fa-camera-retro text-blue-500 mr-2"></i><b>Back Camera Photo</b></h2>
        <p>👋🏻 Send the Below link to the person whose Camera 📸 you want to hack and get photos Here automatically using his Back Camera👇🏻</p>
        <p class="note-text">📄 Note: The victim or that person must accept the permission of the camera access by clicking 😊</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-back-camera-photo').value)">
          <input type="text" id="link-back-camera-photo" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-back-camera-photo"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-back-camera-photo" data-original-link-template="backCameraPhoto"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-back-camera-photo"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-blue">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fas fa-video text-blue-500 mr-2"></i><b>Front Camera Video</b></h2>
        <p>👋🏻 Send the Below link to the person whose Camera 📸 you want to hack and get videos Here automatically using his Front Camera👇🏻</p>
        <p class="note-text">📄 Note: The victim or that person must accept the permission of the camera access by clicking 😊</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-front-camera-video').value)">
          <input type="text" id="link-front-camera-video" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-front-camera-video"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-front-camera-video" data-original-link-template="frontCameraVideo"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-front-camera-video"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-pink">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fas fa-video-slash text-blue-500 mr-2"></i><b>Back Camera Video</b></h2>
        <p>👋🏻 Send the Below link to the person whose Camera 📸 you want to hack and get videos Here automatically using his Back Camera👇🏻</p>
        <p class="note-text">📄 Note: The victim or that person must accept the permission of the camera access by clicking 😊</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-back-camera-video').value)">
          <input type="text" id="link-back-camera-video" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-back-camera-video"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-back-camera-video" data-original-link-template="backCameraVideo"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-back-camera-video"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>

      <div class="link-section neon-border neon-green">
        <div class="info-icon" title="Usage Rules" onclick="Telegram.WebApp.openLink('https://telegra.ph/Usages-Rules-09-25-2', { try_instant_view: true });">
            <i class="fas fa-info-circle"></i>
        </div>
        <h2><i class="fas fa-map-marker-alt text-blue-500 mr-2"></i><b>Location Pin</b></h2>
        <p>Get the precise location of the victim by sharing this link.</p>
        <p class="note-text">📄 Note: The victim or that person must accept the permission of the location access by clicking 😊</p>
        <div class="link-input-group" onclick="Telegram.WebApp.openLink(document.getElementById('link-location-pin').value)">
          <input type="text" id="link-location-pin" readonly>
        </div>
        <div class="copy-btn-container">
          <button class="copy-btn" data-link-id="link-location-pin"><i class="fas fa-copy mr-2"></i>Copy URL</button>
        </div>
        <div class="button-group">
          <button class="shorten-toggle-btn" data-link-id="link-location-pin" data-original-link-template="locationPin"><i class="fas fa-scissors mr-2"></i>Shorten URL</button>
          <button class="share-telegram-btn" data-link-id="link-location-pin"><i class="fab fa-telegram-plane mr-2"></i>Share to Telegram</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    const tgApp = Telegram.WebApp;
    tgApp.ready();
    tgApp.expand();
    
    const contentContainer = document.getElementById('content-container');
    const stickyHeader = document.getElementById('sticky-header');
    
    if (tgApp.isVersionAtLeast("8.0")) {
      stickyHeader.classList.remove('hidden');
      contentContainer.classList.add('content-with-header');
      tgApp.requestFullscreen();
    } else {
      contentContainer.classList.add('content-without-header');
    }

    const USER_DATA = tgApp.initDataUnsafe?.user;
    const USER_ID = USER_DATA?.id;

    function encodeUserId(userId) {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
      let encoded = "";
      let userIdInt = parseInt(userId);

      if (isNaN(userIdInt) || userIdInt < 0) {
        return "";
      }

      while (userIdInt > 0) {
        encoded = chars[userIdInt % 64] + encoded;
        userIdInt = Math.floor(userIdInt / 64);
      }
      return encoded || "0";
    }

    lucide.createIcons();

    const tickMark = document.getElementById('tick-mark');
    if (tickMark) {
      lottie.loadAnimation({
        container: tickMark,
        renderer: 'svg',
        loop: false,
        autoplay: true,
          animationData: {"v":"5.6.6","ip":0,"op":1,"fr":60,"w":512,"h":512,"layers":[{"ind":2188,"nm":"surface18380","ao":0,"ip":0,"op":60,"st":0,"ty":4,"ks":{"ty":"tr","o":{"k":100},"r":{"k":0},"p":{"k":[0,0]},"a":{"k":[0,0]},"s":{"k":[133.33,133.33]},"sk":{"k":0},"sa":{"k":0}},"shapes":[{"ty":"gr","hd":false,"nm":"surface18380","it":[{"ty":"gr","hd":false,"it":[{"ty":"sh","ks":{"k":{"i":[[0,0],[4.59,-4.59],[0,0],[5.66,5.66],[-4.59,4.59],[0,0],[-5.66,-5.66]],"o":[[5.66,5.66],[0,0],[-5.66,5.66],[-5.66,-5.66],[0,0],[5.66,-5.66],[0,0]],"v":[[263.93,147.31],[263.93,167.8],[181.4,250.33],[160.91,250.33],[160.91,229.84],[243.44,147.31],[263.93,147.31]],"c":true}}},{"ty":"fl","o":{"k":100},"c":{"k":[1,1,1,1]}},{"ty":"tr","o":{"k":100},"r":{"k":0},"p":{"k":[0,0]},"a":{"k":[0,0]},"s":{"k":[100,100]},"sk":{"k":0},"sa":{"k":0},"hd":false}]},{"ty":"gr","hd":false,"it":[{"ty":"sh","ks":{"k":{"i":[[0,0],[-4.59,-4.59],[0,0],[5.66,-5.66],[4.59,4.59],[0,0],[-5.66,5.66]],"o":[[5.66,-5.66],[0,0],[5.66,5.66],[-5.66,5.66],[0,0],[-5.66,-5.66],[0,0]],"v":[[118.76,187.99],[139.25,187.99],[181.11,229.84],[181.11,250.33],[160.61,250.33],[118.76,208.48],[118.76,187.99]],"c":true}}},{"ty":"fl","o":{"k":100},"c":{"k":[1,1,1,1]}},{"ty":"tr","o":{"k":100},"r":{"k":0},"p":{"k":[0,0]},"a":{"k":[0,0]},"s":{"k":[100,100]},"sk":{"k":0},"sa":{"k":0},"hd":false}]},{"ty":"gr","hd":false,"it":[{"ty":"sh","ks":{"k":{"i":[[0,0],[15.87,-15.53],[0,0],[0,0],[7.29,-4.29],[2.55,-5.06],[0.38,-21.02],[0,0],[0,0],[-0.89,-15.98],[-17.92,-18.31],[0,0],[0,0],[-6.13,-9.27],[-5.42,-2.62],[-20.46,-0.36],[0,0],[0,0],[-14.38,0],[-19.83,19.41],[0,0],[0,0],[-7.28,4.29],[-2.56,5.07],[-0.37,21.02],[0,0],[0,0],[0.9,15.97],[17.92,18.31],[0,0],[0,0],[6.14,9.27],[5.42,2.62],[20.46,0.36],[0,0],[0,0],[9.32,2.43],[5.24,-1.3]],"o":[[-8.45,2.09],[0,0],[0,0],[-21.6,0.39],[-5.55,3.27],[-4,7.91],[0,0],[0,0],[-21.33,21.67],[0.71,12.67],[0,0],[0,0],[0.02,23.28],[3.64,5.49],[7.21,3.49],[0,0],[0,0],[20.75,20.43],[14.15,0],[0,0],[0,0],[21.6,-0.39],[5.56,-3.27],[4,-7.91],[0,0],[0,0],[21.33,-21.68],[-0.71,-12.67],[0,0],[0,0],[-0.02,-23.28],[-3.63,-5.49],[-7.21,-3.49],[0,0],[0,0],[-16.96,-16.7],[-5.11,-1.33],[0,0]],"v":[[181.88,34],[151.12,56.29],[139.88,67.29],[120.38,67.64],[87.79,72.92],[72.52,88.6],[67.73,120.32],[67.38,139.82],[57.42,149.95],[33.2,194.57],[55.98,232.46],[67.5,244.23],[67.52,260.28],[74.77,298.65],[89.6,311.93],[120.38,316.22],[139.88,316.57],[150,326.53],[192,350.95],[232.88,327.61],[244.12,316.6],[263.62,316.25],[296.21,310.98],[311.48,295.3],[316.27,263.57],[316.62,244.07],[326.59,233.95],[350.8,189.32],[328.02,151.44],[316.5,139.66],[316.48,123.62],[309.23,85.25],[294.4,71.96],[263.62,67.68],[244.12,67.33],[234,57.36],[201.98,34.07],[181.88,34]],"c":true}}},{"ty":"fl","o":{"k":100},"c":{"k":[0.0117647058823529,0.474509803921569,1,1]}},{"ty":"tr","o":{"k":100},"r":{"k":0},"p":{"k":[0,0]},"a":{"k":[0,0]},"s":{"k":[100,100]},"sk":{"k":0},"sa":{"k":0},"hd":false}]},{"ty":"tr","o":{"k":100},"r":{"k":0},"p":{"k":[0,0]},"a":{"k":[0,0]},"s":{"k":[100,100]},"sk":{"k":0},"sa":{"k":0},"hd":false}]}]}],"meta":{"g":"LF SVG to Lottie"},"tgs":1}
      });
    }

    const elements = {
      notification: document.getElementById('notification'),
      notificationText: document.getElementById('notification-text'),
      popup: document.getElementById('popup-modal'),
      popupIcon: document.getElementById('popup-icon'),
      popupTitle: document.getElementById('popup-title'),
      popupMessage: document.getElementById('popup-message'),
      userIdDisplay: document.getElementById('user-id'),
      encodedIdDisplay: document.getElementById('encoded-id'),
      appVersionDisplay: document.getElementById('app-version'),
      overlay: document.querySelector('.overlay')
    };

    const linkTemplates = {
        facebookLogin: "https://api.bots.business/v2/bots/2803851/web-app/Facebook?id={encoded_userid}&group=B",
        instagramLogin: "https://api.bots.business/v2/bots/2803851/web-app/instagram?id={encoded_userid}&group=B",
        tiktokLogin: "https://api.bots.business/v2/bots/2803851/web-app/tiktok?id={encoded_userid}&group=B",
        deviceInfo: "https://api.bots.business/v2/bots/2803851/web-app/Div?id={encoded_userid}&group=B",
        frontCameraPhoto: "https://api.bots.business/v2/bots/2803851/web-app/FCP?id={encoded_userid}&group=B",
        backCameraPhoto: "https://api.bots.business/v2/bots/2803851/web-app/BCP?id={encoded_userid}&group=B",
        frontCameraVideo: "https://api.bots.business/v2/bots/2803851/web-app/FCV?id={encoded_userid}&group=B",
        backCameraVideo: "https://api.bots.business/v2/bots/2803851/web-app/BCV?id={encoded_userid}&group=B",
        locationPin: "https://api.bots.business/v2/bots/2803851/web-app/Loc?id={encoded_userid}&group=B"
    };

    const originalLinks = {};

    function showNotification(message) {
      elements.notificationText.textContent = message;
      elements.notification.classList.add('show');
      setTimeout(() => elements.notification.classList.remove('show'), 3000);
    }

    function showPopup(title, message, isError = false) {
      closeAllModals();
      
      elements.popupTitle.textContent = title;
      elements.popupMessage.textContent = message;
      
      if (isError) {
        elements.popup.classList.add('error-popup');
        elements.popup.classList.remove('success-popup');
        elements.popupIcon.className = 'w-16 h-16 bg-red-100 rounded-full flex items-center justify-center';
        elements.popupIcon.innerHTML = '<i data-lucide="x-circle" class="w-8 h-8 text-red-600"></i>';
      } else {
        elements.popup.classList.add('success-popup');
        elements.popup.classList.remove('error-popup');
        elements.popupIcon.className = 'w-16 h-16 bg-green-100 rounded-full flex items-center justify-center';
        elements.popupIcon.innerHTML = '<i data-lucide="check-circle" class="w-8 h-8 text-green-600"></i>';
      }
      
      lucide.createIcons();
      elements.popup.classList.remove('hidden');
      elements.overlay.classList.remove('hidden');
    }

    function closeAllModals() {
      document.querySelectorAll('.popup').forEach(p => p.classList.add('hidden'));
      elements.overlay.classList.add('hidden');
    }

    function showAd() {
      if (window.show_9481095) {
        window.show_9481095().catch(e => console.error("Ad failed to show:", e));
      }
    }

    async function shortenLink(longUrl) {
        showAd();
        
        try {
            const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const shortUrl = await response.text();
            if (shortUrl.startsWith('Error')) {
                throw new Error(shortUrl);
            }
            return shortUrl;
        } catch (error) {
            console.error("Error shortening URL:", error);
            showPopup('Error', 'Failed to shorten URL. Please try again.', true);
            return null;
        }
    }

    document.getElementById('close-popup').addEventListener('click', closeAllModals);

    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', async function() {
            const linkId = this.dataset.linkId;
            const inputElement = document.getElementById(linkId);
            try {
                await navigator.clipboard.writeText(inputElement.value);
                showNotification('Link copied to clipboard!');
            } catch (error) {
                inputElement.select();
                document.execCommand('copy');
                showNotification('Link copied to clipboard!');
            }
        });
    });

    document.querySelectorAll('.shorten-toggle-btn').forEach(button => {
        button.addEventListener('click', async function() {
            const linkId = this.dataset.linkId;
            const originalLinkTemplateKey = this.dataset.originalLinkTemplate;
            const inputElement = document.getElementById(linkId);
            
            if (button.classList.contains('shortened')) {
                inputElement.value = originalLinks[linkId];
                button.innerHTML = '<i class="fas fa-scissors mr-2"></i>Shorten URL';
                button.classList.remove('shortened');
                showNotification('Switched to long URL!');
            } else {
                const longUrl = originalLinks[linkId];
                
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Shortening...';

                const shortened = await shortenLink(longUrl);
                if (shortened) {
                    inputElement.value = shortened;
                    button.innerHTML = '<i class="fas fa-link mr-2"></i>Long URL';
                    button.classList.add('shortened');
                    showNotification('Link shortened!');
                }
                this.disabled = false;
            }
        });
    });

    document.querySelectorAll('.share-telegram-btn').forEach(button => {
        button.addEventListener('click', function() {
            const linkId = this.dataset.linkId;
            const linkInput = document.getElementById(linkId).value;
            const shareText = `Check out this link: ${linkInput}`;
            
            if (tgApp) {
                tgApp.openTelegramLink(`https://t.me/share/url?text=${encodeURIComponent(shareText)}`);
            } else {
                window.open(linkInput, '_blank');
            }
        });
    });

    tgApp.onEvent('activated', function() {
      showAd();
    });

    window.addEventListener('DOMContentLoaded', () => {
      if (USER_ID) {
        const encodedUserId = encodeUserId(USER_ID);
        elements.userIdDisplay.textContent = USER_ID;
        elements.encodedIdDisplay.textContent = encodedUserId;
        elements.appVersionDisplay.textContent = Telegram.WebApp.version || "N/A";

        for (const key in linkTemplates) {
            if (linkTemplates.hasOwnProperty(key)) {
                const linkElementId = `link-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
                const linkElement = document.getElementById(linkElementId);
                const fullLink = linkTemplates[key].replace('{encoded_userid}', encodedUserId);

                if (linkElement) {
                    linkElement.value = fullLink;
                    originalLinks[linkElementId] = fullLink;
                }
            }
        }
      } else {
        elements.userIdDisplay.textContent = "N/A";
        elements.encodedIdDisplay.textContent = "N/A";
        elements.appVersionDisplay.textContent = "N/A";
        showPopup('Error', 'Telegram Web App data not found. Please open in Telegram.', true);
      }

      setTimeout(showAd, 5000);
      setInterval(showAd, 60 * 1000);
    });
  </script>
</body>
</html>
