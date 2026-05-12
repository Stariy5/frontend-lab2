const logEl = document.getElementById("log");
const imagesEl = document.getElementById("images");
const counterEl = document.getElementById("counter");

function log(message) {
  logEl.textContent += message + "\n";
}

function clearImages() {
  imagesEl.innerHTML = "";
}

function incrementLoadCounter() {
  const key = "page_load_count";
  const raw = localStorage.getItem(key);  
  const current = raw === null ? 0 : Number(raw);
  const next = current + 1;

  localStorage.setItem(key, String(next));
  counterEl.textContent = String(next);

  alert("Вы загрузили/обновили страницу: " + next + " раз(а).");
  log("[Task 1] loadCount = " + next);
}

function promptFive(messagePrefix) {
  const arr = [];
  for (let i = 1; i <= 5; i++) {
    const value = prompt(`${messagePrefix} (${i}/5):`);
    if (value === null) return null;
    arr.push(value.trim());
  }
  return arr;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);

    img.onerror = () => reject(new Error("Can't load image: " + url));

    img.alt = "loaded image";
    img.src = url; 
  });
}

function appendCantLoad() {
  const p = document.createElement("p");
  p.textContent = "Can’t load image"; 
  imagesEl.appendChild(p);
}

function appendImage(img) {
  imagesEl.appendChild(img);
}

function task2_ordered_promises() {
  clearImages();

  const urls = promptFive("Введите URL картинки");
  if (urls === null) return;

  log("[Task 2] Start ordered loading (Promise chain)");

  urls.reduce((chain, url, idx) => {
    return chain.then(() => {
      log(`  -> loading #${idx + 1}: ${url}`);
      return loadImage(url)
        .then((img) => {
          appendImage(img);
          log(`     OK #${idx + 1}`);
        })
        .catch(() => {
          appendCantLoad();
          log(`     FAIL #${idx + 1}`);
        });
    });
  }, Promise.resolve());
}

function task3_unordered_promises() {
  clearImages();

  const urls = promptFive("Введите URL картинки");
  if (urls === null) return;

  log("[Task 3] Start unordered loading (parallel)");

  urls.forEach((url, idx) => {
    log(`  -> start loading #${idx + 1}: ${url}`);

    loadImage(url)
      .then((img) => {
        appendImage(img);
        log(`     OK #${idx + 1} (displayed now)`);
      })
      .catch(() => {
        appendCantLoad();
        log(`     FAIL #${idx + 1} (displayed now)`);
      });
  });
}

async function task4_ordered_asyncAwait() {
  clearImages();

  const urls = promptFive("Введите URL картинки");
  if (urls === null) return;

  log("[Task 4a] ordered async/await");

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    log(`  -> loading #${i + 1}: ${url}`);
    try {
      const img = await loadImage(url);
      appendImage(img);
      log(`     OK #${i + 1}`);
    } catch {
      appendCantLoad();
      log(`     FAIL #${i + 1}`);
    }
  }
}

async function task4_unordered_asyncAwait() {
  clearImages();

  const urls = promptFive("Введите URL картинки");
  if (urls === null) return;

  log("[Task 4b] unordered async/await (parallel start + await allSettled)");

  const tasks = urls.map((url, idx) =>
    loadImage(url)
      .then((img) => {
        appendImage(img);
        log(`     OK #${idx + 1}`);
      })
      .catch(() => {
        appendCantLoad();
        log(`     FAIL #${idx + 1}`);
      })
  );

  await Promise.allSettled(tasks);

  log("  -> all finished");
}

const bannedCountries = new Set([
  "Russia",
  "Belarus",
  "Afghanistan",
  "China",
  "Venezuela",
  "Iran",
  "Россия",
  "Беларусь",
  "Афганистан",
  "Китай",
  "Венесуэла",
  "Иран",
]);

function looksLikeIPv4(ip) {
  const m = ip.match(/^(\d{1,3}\.){3}\d{1,3}$/);
  if (!m) return false;
  return ip.split(".").every((oct) => {
    const n = Number(oct);
    return Number.isInteger(n) && n >= 0 && n <= 255;
  });
}

async function fetchCountryNameByIP(ip) {
  const url = "https://json.geoiplookup.io/" + encodeURIComponent(ip);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("HTTP " + res.status + " for " + ip);
  }

  const data = await res.json();
  return data.country_name;
}

async function task5_ipSecurityCheck() {
  const ips = promptFive("Введите IP для проверки");
  if (ips === null) return;

  for (const ip of ips) {
    if (!looksLikeIPv4(ip)) {
      alert("Некорректный IPv4: " + ip);
      return;
    }
  }

  log("[Task 5] Checking IP countries...");

  try {
    const countries = await Promise.all(ips.map(fetchCountryNameByIP));

    log("Countries: " + countries.join(", "));

    const blocked = countries.some((c) => bannedCountries.has(c));

    if (blocked) {
      alert("Our services are not available in your country");
    } else {
      alert("Welcome to our website!");
    }
  } catch (e) {
    alert("Ошибка запроса к API: " + e.message);
  }
}

incrementLoadCounter();

const choice = prompt(
  "Выберите задание:\n" +
  "2 — картинки по порядку (Promise)\n" +
  "3 — картинки без порядка (Promise)\n" +
  "4 — async/await: 4a по порядку, 4b без порядка\n" +
  "5 — проверка 5 IP через API"
);

switch (choice) {
  case "2":
    task2_ordered_promises();
    break;
  case "3":
    task3_unordered_promises();
    break;
  case "4": {
    const sub = prompt("Введите: a — по порядку, b — без порядка");
    if (sub === "a") task4_ordered_asyncAwait();
    else if (sub === "b") task4_unordered_asyncAwait();
    else alert("Неверный выбор");
    break;
  }
  case "5":
    task5_ipSecurityCheck();
    break;
  default:
    alert("Ничего не выбрано");
}