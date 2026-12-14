
const tools = [
  {id:"word",name:"Word Counter",category:"Text",icon:"📝",desc:"Count words, characters and sentences."},
  {id:"case",name:"Case Converter",category:"Text",icon:"🔠",desc:"Convert text into different letter cases."},
  {id:"clean",name:"Text Cleaner",category:"Text",icon:"🧹",desc:"Remove extra spaces and clean text."},

  {id:"percentage",name:"Percentage Calculator",category:"Calculators",icon:"📊",desc:"Calculate percentages instantly."},
  {id:"age",name:"Age Calculator",category:"Calculators",icon:"🎂",desc:"Calculate your exact age."},
  {id:"bmi",name:"BMI Calculator",category:"Calculators",icon:"⚖️",desc:"Calculate your body mass index."},

  {id:"resize",name:"Image Resizer",category:"Image",icon:"📐",desc:"Resize images in your browser."},
  {id:"compress",name:"Image Compressor",category:"Image",icon:"🗜️",desc:"Reduce image file size."},
  {id:"convert",name:"Image Converter",category:"Image",icon:"🖼️",desc:"Convert images to PNG, JPEG or WebP."},

  {id:"qr",name:"QR Generator",category:"Productivity",icon:"▦",desc:"Generate QR codes from text or links."},
  {id:"password",name:"Password Generator",category:"Productivity",icon:"🔐",desc:"Create strong random passwords."},
  {id:"unit",name:"Unit Converter",category:"Productivity",icon:"📏",desc:"Convert common measurement units."}
];

const grid = document.getElementById("toolsGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("toolCount");
const empty = document.getElementById("emptyMessage");

let activeCategory = "All";

function renderTools() {
  const query = search.value.toLowerCase().trim();

  const filtered = tools.filter(tool => {
    const matchesCategory =
      activeCategory === "All" || tool.category === activeCategory;

    const matchesSearch =
      tool.name.toLowerCase().includes(query) ||
      tool.desc.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map(tool => `
    <article class="tool-card">
      <div class="tool-icon">${tool.icon}</div>
      <h3>${tool.name}</h3>
      <p>${tool.desc}</p>
      <button class="tool-link" data-open="${tool.id}">
        Open tool →
      </button>
    </article>
  `).join("");

  count.textContent = `${filtered.length} tools`;
  empty.hidden = filtered.length !== 0;
}

search.addEventListener("input", renderTools);

document.getElementById("categories").addEventListener("click", e => {
  const button = e.target.closest(".category");
  if (!button) return;

  document.querySelectorAll(".category").forEach(b =>
    b.classList.remove("active")
  );

  button.classList.add("active");
  activeCategory = button.dataset.category;
  renderTools();
});

// Tool window styling
const modalStyle = document.createElement("style");
modalStyle.textContent = `
.xemo-modal {
  position:fixed; inset:0; z-index:9999;
  background:#000c; display:flex;
  align-items:center; justify-content:center;
  padding:16px;
}
.xemo-panel {
  background:#111114; border:1px solid #38333f;
  border-radius:17px; padding:25px;
  width:100%; max-width:500px;
  max-height:90vh; overflow-y:auto;
  color:#f5f5f5;
}
.xemo-panel h2 {font-size:25px;margin:0 0 18px}
.xemo-close {
  float:right;background:#25232b;color:white;
  border:0;border-radius:8px;padding:7px 12px;
  cursor:pointer;
}
.xemo-panel input,.xemo-panel textarea,.xemo-panel select {
  width:100%;padding:12px;margin:8px 0 15px;
  border:1px solid #38333f;border-radius:8px;
  background:#09090b;color:white;
}
.xemo-panel textarea {min-height:110px;resize:vertical}
.xemo-panel label {font-size:13px;color:#c4b5fd}
.xemo-panel button.action {
  background:#a78bfa;color:#100b1b;
  border:0;border-radius:8px;padding:11px 16px;
  font-weight:700;cursor:pointer;margin:4px;
}
.xemo-result {
  background:#201c29;border-radius:9px;
  padding:13px;margin-top:15px;
  overflow-wrap:anywhere;
}
.xemo-panel .muted {color:#aaa;font-size:13px}
.xemo-panel canvas,.xemo-panel img.preview {
  max-width:100%;height:auto;margin-top:12px;
}
`;
document.head.appendChild(modalStyle);

function openModal(tool) {
  const old = document.querySelector(".xemo-modal");
  if (old) old.remove();

  const modal = document.createElement("div");
  modal.className = "xemo-modal";

  modal.innerHTML = `
    <div class="xemo-panel">
      <button class="xemo-close">✕</button>
      <h2>${tool.icon} ${tool.name}</h2>
      <div id="toolContent"></div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector(".xemo-close").onclick = () => modal.remove();
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.remove();
  });

  const content = modal.querySelector("#toolContent");
  showTool(tool.id, content);
}

grid.addEventListener("click", e => {
  const button = e.target.closest("[data-open]");
  if (!button) return;

  const tool = tools.find(t => t.id === button.dataset.open);
  if (tool) openModal(tool);
});

function showTool(id, el) {
  const field = (label, type="text", placeholder="Enter here") => `
    <label>${label}</label>
    <input type="${type}" placeholder="${placeholder}" class="field">
  `;

  const area = (label, placeholder="Enter your text") => `
    <label>${label}</label>
    <textarea class="field" placeholder="${placeholder}"></textarea>
  `;

  const button = `<button class="action run">Calculate / Convert</button>`;
  const result = `<div class="xemo-result output" hidden></div>`;

  let html = "";

  switch(id) {
    case "word":
      html = area("Your text") + result;
      break;

    case "case":
      html = area("Your text") + `
        <select class="mode">
          <option value="upper">UPPERCASE</option>
          <option value="lower">lowercase</option>
          <option value="title">Title Case</option>
          <option value="sentence">Sentence case</option>
        </select>
        ${button}${result}`;
      break;

    case "clean":
      html = area("Text to clean") + button + result;
      break;

    case "percentage":
      html = field("Percentage (%)","number","e.g. 20") +
        field("Number","number","e.g. 500") + button + result;
      break;

    case "age":
      html = field("Date of birth","date") + button + result;
      break;

    case "bmi":
      html = field("Weight (kg)","number","e.g. 60") +
        field("Height (cm)","number","e.g. 175") +
        button + result;
      break;

    case "password":
      html = field("Password length","number","16") + `
        <label><input type="checkbox" class="numbers" checked> Include numbers</label>
        <label><input type="checkbox" class="symbols" checked> Include symbols</label>
        ${button}${result}`;
      break;

    case "unit":
      html = field("Value","number","Enter value") + `
        <label>Conversion</label>
        <select class="mode">
          <option value="km-mi">Kilometres → Miles</option>
          <option value="mi-km">Miles → Kilometres</option>
          <option value="kg-lb">Kilograms → Pounds</option>
          <option value="lb-kg">Pounds → Kilograms</option>
          <option value="cm-in">Centimetres → Inches</option>
          <option value="in-cm">Inches → Centimetres</option>
          <option value="c-f">Celsius → Fahrenheit</option>
          <option value="f-c">Fahrenheit → Celsius</option>
          <option value="km-m">Kilometres → Metres</option>
          <option value="m-km">Metres → Kilometres</option>
        </select>
        ${button}${result}`;
      break;

    case "resize":
    case "compress":
    case "convert":
      html = `
        <label>Select image</label>
        <input type="file" class="file" accept="image/*">
        <div class="image-settings"></div>
        ${button}${result}`;
      break;

    case "qr":
      html = field("Text or URL","text","https://example.com") +
        button + result;
      break;
  }

  el.innerHTML = html;

  const output = el.querySelector(".output");
  const inputs = () => [...el.querySelectorAll(".field")];

  function showResult(text) {
    output.hidden = false;
    output.textContent = text;
  }

  if (id === "word") {
    const textArea = el.querySelector("textarea");
    textArea.addEventListener("input", () => {
      const text = textArea.value;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const chars = text.length;
      const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
      output.hidden = false;
      output.textContent =
        `Words: ${words} | Characters: ${chars} | Sentences: ${sentences}`;
    });
  }

  if (["resize","compress","convert"].includes(id)) {
    const fileInput = el.querySelector(".file");
    const settings = el.querySelector(".image-settings");
    let image = null;

    fileInput.addEventListener("change", () => {
      const file = fileInput.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        showResult("Please select a valid image.");
        return;
      }

      const url = URL.createObjectURL(file);
      image = new Image();

      image.onload = () => {
        settings.innerHTML = `
          <p class="muted">Original: ${image.width} × ${image.height}</p>
          ${id === "resize" ? `
            ${field("Width (px)","number",image.width)}
            ${field("Height (px)","number",image.height)}
          ` : ""}
          ${id === "compress" ? `
            <label>Quality (10–100%)</label>
            <input class="quality" type="number" min="10" max="100" value="75">
          ` : ""}
          ${id === "convert" ? `
            <label>Output format</label>
            <select class="format">
              <option value="image/png">PNG</option>
              <option value="image/jpeg">JPEG</option>
              <option value="image/webp">WebP</option>
            </select>
          ` : ""}
          <img class="preview" src="${url}" alt="Image preview">
        `;
      };

      image.src = url;
    });

    el.querySelector(".run").onclick = () => {
      if (!image) return showResult("Please select an image first.");

      let width = image.width;
      let height = image.height;
      let quality = 0.75;
      let format = "image/png";

      if (id === "resize") {
        width = Number(settings.querySelectorAll("input")[0].value);
        height = Number(settings.querySelectorAll("input")[1].value);
      }

      if (id === "compress") {
        quality = Math.min(100,Math.max(10,
          Number(settings.querySelector(".quality").value))) / 100;
        format = "image/jpeg";
      }

      if (id === "convert") {
        format = settings.querySelector(".format").value;
      }

      if (!Number.isInteger(width) || !Number.isInteger(height) ||
          width < 1 || height < 1 || width > 10000 || height > 10000) {
        return showResult("Enter valid image dimensions (1–10000 px).");
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0,0,width,height);
      }

      ctx.drawImage(image,0,0,width,height);

      canvas.toBlob(blob => {
        if (!blob) return showResult("Image conversion failed.");

        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = `xemo-${id}.${format.split("/")[1]}`;
        link.click();

        showResult(`Done! Output size: ${(blob.size/1024).toFixed(1)} KB`);
        setTimeout(() => URL.revokeObjectURL(url),60000);
      },format,quality);
    };

    return;
  }

  el.querySelector(".run").onclick = async () => {
    const values = inputs().map(input => input.value);

    switch(id) {
      case "case": {
        const text = values[0];
        const mode = el.querySelector(".mode").value;
        let converted = text;

        if (mode === "upper") converted = text.toUpperCase();
        if (mode === "lower") converted = text.toLowerCase();
        if (mode === "title")
          converted = text.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
        if (mode === "sentence")
          converted = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,c=>c.toUpperCase());

        showResult(converted);
        break;
      }

      case "clean":
        showResult(values[0].replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").trim());
        break;

      case "percentage": {
        const p = Number(values[0]);
        const n = Number(values[1]);
        if (values.some(v=>v.trim()==="") || !Number.isFinite(p) || !Number.isFinite(n))
          return showResult("Enter valid numbers.");
        showResult(`${p}% of ${n} = ${(p*n/100).toFixed(2)}`);
        break;
      }

      case "age": {
        const dob = new Date(values[0]+"T00:00:00");
        const now = new Date();

        if (!values[0] || Number.isNaN(dob.getTime()) || dob > now)
          return showResult("Enter a valid past date.");

        let years = now.getFullYear()-dob.getFullYear();
        let months = now.getMonth()-dob.getMonth();
        let days = now.getDate()-dob.getDate();

        if (days < 0) {
          months--;
          days += new Date(now.getFullYear(),now.getMonth(),0).getDate();
        }
        if (months < 0) {
          years--;
          months += 12;
        }

        showResult(`Your age: ${years} years, ${months} months and ${days} days.`);
        break;
      }

      case "bmi": {
        const weight = Number(values[0]);
        const height = Number(values[1])/100;

        if (!weight || !height || weight <= 0 || height <= 0)
          return showResult("Enter valid weight and height.");

        const bmi = weight/(height*height);
        const category = bmi < 18.5 ? "Underweight" :
          bmi < 25 ? "Normal range" :
          bmi < 30 ? "Overweight" : "Obesity range";

        showResult(`Your BMI: ${bmi.toFixed(1)} — ${category}. Adult BMI screening only.`);
        break;
      }

      case "password": {
        const length = Number(values[0]);
        if (!Number.isInteger(length) || length < 8 || length > 64)
          return showResult("Choose a length between 8 and 64.");

        let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (el.querySelector(".numbers").checked) chars += "0123456789";
        if (el.querySelector(".symbols").checked) chars += "!@#$%^&*_-+=";

        const random = new Uint32Array(length);
        crypto.getRandomValues(random);
        const password = Array.from(random,n=>chars[n%chars.length]).join("");

        output.hidden = false;
        output.textContent = password;

        const copy = document.createElement("button");
        copy.className = "action";
        copy.textContent = "Copy password";
        copy.onclick = () => navigator.clipboard.writeText(password)
          .then(()=>copy.textContent="Copied!")
          .catch(()=>copy.textContent="Copy unavailable");
        output.appendChild(document.createElement("br"));
        output.appendChild(copy);
        break;
      }

      case "unit": {
        const n = Number(values[0]);
        if (values[0].trim()==="" || !Number.isFinite(n))
          return showResult("Enter a valid number.");

        const conversions = {
          "km-mi":n*0.621371,
          "mi-km":n/0.621371,
          "kg-lb":n*2.20462,
          "lb-kg":n/2.20462,
          "cm-in":n/2.54,
          "in-cm":n*2.54,
          "c-f":n*9/5+32,
          "f-c":(n-32)*5/9,
          "km-m":n*1000,
          "m-km":n/1000
        };

        showResult(`Result: ${conversions[el.querySelector(".mode").value].toFixed(4)}`);
        break;
      }

      case "qr": {
        const text = values[0].trim();
        if (!text) return showResult("Enter some text or a URL.");

        output.hidden = false;
        output.textContent = "Generating QR code...";

        try {
          if (!window.QRCode) {
            await new Promise((resolve,reject) => {
              const script = document.createElement("script");
              script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
              script.onload = resolve;
              script.onerror = reject;
              document.head.appendChild(script);
            });
          }

          output.textContent = "";
          const holder = document.createElement("div");
          holder.style.background = "white";
          holder.style.padding = "12px";
          holder.style.display = "inline-block";
          output.appendChild(holder);

          new QRCode(holder,{text,width:200,height:200});

          const note = document.createElement("p");
          note.textContent = "Your QR code is ready.";
          output.appendChild(note);
        } catch {
          showResult("QR library could not load. Check your internet connection.");
        }
        break;
      }
    }
  };
}

renderTools();
