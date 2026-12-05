const puppeteer = require("puppeteer-core");
const fs = require("fs");

(async () => {
  const b64 = fs.readFileSync("E:/shradhanjali-card/saraswati.jpg").toString("base64");
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: "new",
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage();
  const dataUrl = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const w = 900, h = 1200;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h);
    const p = data.data;
    const cx = w / 2, cy = h / 2;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const dx = (x - cx) / (w / 2);
        const dy = (y - cy) / (h / 2);
        const d = Math.sqrt(dx * dx + dy * dy);
        let a = (1.08 - d) / 0.42;
        a = Math.max(0, Math.min(1, a));
        a = a * a * (3 - 2 * a);
        const i = (y * w + x) * 4;
        // Dim the painting towards white so it reads as a faint watermark.
        p[i] = Math.round(255 - (255 - p[i]) * 0.14);
        p[i + 1] = Math.round(255 - (255 - p[i + 1]) * 0.14);
        p[i + 2] = Math.round(255 - (255 - p[i + 2]) * 0.14);
        p[i + 3] = Math.round(p[i + 3] * a);
      }
    }
    ctx.putImageData(data, 0, 0);
    return c.toDataURL("image/webp", 0.9);
  }, "data:image/jpeg;base64," + b64);
  fs.writeFileSync("E:/shradhanjali-card/saraswati.webp", Buffer.from(dataUrl.split(",")[1], "base64"));
  console.log("wrote saraswati.webp", Math.round(fs.statSync("E:/shradhanjali-card/saraswati.webp").size / 1024), "KB");
  await browser.close();
})();
