(() => {
  const timeEl = document.getElementById("current-time");
  const dateEl = document.getElementById("current-date");
  const input = document.getElementById("alarm-input");
  const setBtn = document.getElementById("set-btn");
  const clearBtn = document.getElementById("clear-btn");
  const statusText = document.getElementById("status-text");
  const statusBox = document.querySelector(".status");
  const ringing = document.getElementById("ringing");
  const stopBtn = document.getElementById("stop-btn");

  let alarmTime = null; // "HH:MM:SS"
  let lastTriggered = null; // avoid re-firing in the same minute
  let audioCtx = null;
  let oscTimer = null;

  const pad = (n) => String(n).padStart(2, "0");

  const formatNow = (d) =>
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

  const formatDate = (d) =>
    `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())}`;

  const tick = () => {
    const now = new Date();
    timeEl.textContent = formatNow(now);
    dateEl.textContent = formatDate(now);

    if (alarmTime) {
      const current = formatNow(now);
      const target = alarmTime.length === 5 ? alarmTime + ":00" : alarmTime;
      if (current === target && lastTriggered !== target) {
        lastTriggered = target;
        triggerAlarm();
      }
    }
  };

  const beep = () => {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audioCtx.currentTime + 0.4
    );
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.42);
  };

  const triggerAlarm = () => {
    ringing.classList.remove("hidden");
    beep();
    oscTimer = setInterval(beep, 700);
  };

  const stopAlarm = () => {
    ringing.classList.add("hidden");
    if (oscTimer) {
      clearInterval(oscTimer);
      oscTimer = null;
    }
  };

  const updateStatus = () => {
    if (alarmTime) {
      const display = alarmTime.slice(0, 5);
      statusText.textContent = `${display} にアラーム鳴るで`;
      statusBox.classList.add("active");
      clearBtn.disabled = false;
    } else {
      statusText.textContent = "アラームは設定されてへんで";
      statusBox.classList.remove("active");
      clearBtn.disabled = true;
    }
  };

  setBtn.addEventListener("click", () => {
    if (!input.value) {
      statusText.textContent = "時刻入れてや";
      return;
    }
    alarmTime = input.value;
    lastTriggered = null;
    updateStatus();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  });

  clearBtn.addEventListener("click", () => {
    alarmTime = null;
    lastTriggered = null;
    updateStatus();
  });

  stopBtn.addEventListener("click", () => {
    stopAlarm();
    alarmTime = null;
    updateStatus();
  });

  tick();
  setInterval(tick, 250);
  updateStatus();
})();
