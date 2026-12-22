// البيانات اللي تقدر تغيرها

const CONFIG = {
  name: "المكنه",

  startDate: "2021-04-04T00:00:00",

  password: "love",

  secretMessage:
    "كل سنة وإنتي أجمل حاجة في حياتي، ويا رب أفضل جنبك وأفرحك دايمًا. بحبك ❤️"
};


// اختصار الوصول للعناصر

const $ = (id) => document.getElementById(id);


// تغيير الاسم والتاريخ

$("heroName").textContent = CONFIG.name;
$("modalName").textContent = CONFIG.name;
$("datePill").textContent = CONFIG.startDate.slice(0, 10);


// شاشة التحميل وتشغيل الأغنية

window.addEventListener("load", () => {

  setTimeout(() => {
    $("loader").classList.add("hidden");
  }, 1700);

});


// مشغل الأغنية

const song = $("song");
const toggle = $("musicToggle");
const statusText = $("musicStatus");


async function playSong() {

  try {

    await song.play();

    toggle.textContent = "Ⅱ";
    statusText.textContent = "تشغيل الآن...";

  } catch (error) {

    toggle.textContent = "▶";
    statusText.textContent =
      "اضغطي تشغيل لبدء الأغنية";

  }

}


toggle.addEventListener("click", async () => {

  if (song.paused) {

    await playSong();

  } else {

    song.pause();

    toggle.textContent = "▶";
    statusText.textContent = "متوقفة مؤقتًا";

  }

});


song.addEventListener("timeupdate", () => {

  if (song.duration) {

    $("progressBar").style.width =
      `${(song.currentTime / song.duration) * 100}%`;

  }

});


song.addEventListener("ended", () => {

  toggle.textContent = "▶";
  statusText.textContent = "انتهت الأغنية";

});


// عداد مدة العلاقة

function updateCounter() {

  const start = new Date(CONFIG.startDate);
  const now = new Date();

  if (Number.isNaN(start.getTime())) return;

  let years =
    now.getFullYear() - start.getFullYear();

  let months =
    now.getMonth() - start.getMonth();

  let days =
    now.getDate() - start.getDate();

  let hours =
    now.getHours() - start.getHours();

  let minutes =
    now.getMinutes() - start.getMinutes();

  let seconds =
    now.getSeconds() - start.getSeconds();


  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }

  if (minutes < 0) {
    minutes += 60;
    hours--;
  }

  if (hours < 0) {
    hours += 24;
    days--;
  }

  if (days < 0) {

    const previousMonth =
      new Date(now.getFullYear(), now.getMonth(), 0);

    days += previousMonth.getDate();
    months--;

  }

  if (months < 0) {
    months += 12;
    years--;
  }


  $("years").textContent = Math.max(0, years);
  $("months").textContent = Math.max(0, months);
  $("days").textContent = Math.max(0, days);
  $("hours").textContent = Math.max(0, hours);
  $("minutes").textContent = Math.max(0, minutes);
  $("seconds").textContent = Math.max(0, seconds);

}


updateCounter();

setInterval(updateCounter, 1000);


// الرسائل المنبثقة

function showMessage(message) {

  $("modalText").textContent = message;

  $("messageModal").classList.remove("hidden");

}


function closeMessage() {

  $("messageModal").classList.add("hidden");

}


let waitingTimeout = null;


function showWaitingThen(callback) {

  const waitingScreen = $("waitingScreen");

  if (!waitingScreen || waitingTimeout !== null) return;

  waitingScreen.classList.remove("hidden");

  waitingTimeout = setTimeout(() => {

    waitingScreen.classList.add("hidden");
    waitingTimeout = null;

    callback();

  }, 1800);

}


$("closeX").addEventListener("click", closeMessage);

$("closeModal").addEventListener("click", closeMessage);


$("messageModal").addEventListener("click", (event) => {

  if (event.target === $("messageModal")) {
    closeMessage();
  }

});


// زر الدخول

$("enterBtn").addEventListener("click", () => {

  $("content").scrollIntoView({
    behavior: "smooth"
  });

});


// تفعيل أزرار الحب والكروت

// شاشة الانتظار قبل فتح الكارت

document.querySelectorAll("[data-message]:not(.memory-card)").forEach((button) => {

  button.addEventListener("click", () => {

    const message = button.dataset.message;
    showWaitingThen(() => showMessage(message));

  });

});


document.querySelectorAll(".memory-card").forEach((card) => {

  card.addEventListener("click", () => {

    card.classList.toggle("is-flipped");
    card.setAttribute(
      "aria-label",
      card.classList.contains("is-flipped")
        ? "اغلاق الكارت"
        : "فتح الكارت"
    );

  });

});


// قفل الموقع بكلمة السر

$("unlockBtn").addEventListener("click", () => {

  const enteredPassword =
    $("secretInput").value.trim().toLowerCase();

  if (enteredPassword === CONFIG.password.toLowerCase()) {

    $("webLock").classList.add("hidden");
    statusText.textContent = "هتبدأ بعد 5 ثواني...";

    showWaitingThen(() => {
      $("site").classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(playSong, 5000);
    });

  } else {

    showMessage("الباسورد غلط يا روحي 😂❤️");

  }

});


$("secretInput").addEventListener("keydown", (event) => {

  if (event.key === "Enter") {

    event.preventDefault();
    $("unlockBtn").click();

  }

});


// القلوب المتحركة

const heartsBg = $("heartsBg");


function makeHeart() {

  const heart = document.createElement("span");

  heart.className = "float-heart";

  heart.textContent =
    Math.random() > 0.5 ? "♥" : "❤";

  heart.style.left =
    `${Math.random() * 100}%`;

  heart.style.fontSize =
    `${10 + Math.random() * 17}px`;

  heart.style.animationDuration =
    `${7 + Math.random() * 8}s`;

  heartsBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 16000);

}


for (let i = 0; i < 16; i++) {

  setTimeout(makeHeart, i * 250);

}


setInterval(makeHeart, 650);