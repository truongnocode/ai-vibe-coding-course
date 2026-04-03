const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

// Icons
const {
  FaRobot, FaCode, FaRocket, FaPaintBrush, FaSearch, FaUsers,
  FaChartLine, FaChartBar, FaCog, FaBell, FaCalendarAlt,
  FaCheckCircle, FaLightbulb, FaGraduationCap, FaHandshake,
  FaSave, FaBug, FaGlobe, FaLock, FaLayerGroup, FaClipboardList,
  FaMobileAlt, FaDatabase, FaDownload, FaTimes, FaArrowRight,
  FaQuestion, FaHeart, FaStar, FaPlay, FaEye
} = require("react-icons/fa");
const {
  SiTiktok, SiYoutube, SiInstagram, SiFacebook, SiGooglechrome
} = require("react-icons/si");

// ── Helpers ──
function renderIconSvg(Icon, color, size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(Icon, { color, size: String(size) })
  );
}
async function iconB64(Icon, color, size = 256) {
  const svg = renderIconSvg(Icon, color, size);
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ── Color palette ──
const C = {
  bg: "0F0F23",        // deep dark
  bgCard: "1A1A3E",    // card bg
  bgLight: "252547",   // lighter card
  accent: "7C3AED",    // purple
  accent2: "2563EB",   // blue
  accentGrad: "6366F1", // indigo
  teal: "14B8A6",
  pink: "EC4899",
  green: "10B981",
  red: "EF4444",
  yellow: "F59E0B",
  orange: "F97316",
  white: "FFFFFF",
  gray: "94A3B8",
  lightGray: "CBD5E1",
  dimText: "64748B",
};

// Shadow factory (fresh each call)
const mkShadow = () => ({ type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.25 });

// ── Gradient bg image (programmatic) ──
async function makeGradientBg(w = 1920, h = 1080) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F0F23"/>
      <stop offset="50%" stop-color="#1A1A3E"/>
      <stop offset="100%" stop-color="#0F0F23"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <circle cx="150" cy="150" r="300" fill="#7C3AED" opacity="0.08"/>
    <circle cx="${w-200}" cy="${h-200}" r="400" fill="#2563EB" opacity="0.06"/>
  </svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function makeAccentBg(w = 1920, h = 1080) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
  </svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "truongnocode";
  pres.title = "AI Vibe Coding - Từ Zero đến Sản phẩm Thực tế";

  const bgData = await makeGradientBg();
  const accentBgData = await makeAccentBg();

  // Pre-render icons
  const icons = {};
  const iconMap = {
    robot: [FaRobot, C.accent],
    code: [FaCode, C.teal],
    rocket: [FaRocket, C.pink],
    paint: [FaPaintBrush, C.yellow],
    search: [FaSearch, C.accent2],
    users: [FaUsers, C.green],
    chart: [FaChartLine, C.teal],
    chartBar: [FaChartBar, C.accent2],
    cog: [FaCog, C.gray],
    bell: [FaBell, C.yellow],
    calendar: [FaCalendarAlt, C.accent],
    check: [FaCheckCircle, C.green],
    bulb: [FaLightbulb, C.yellow],
    grad: [FaGraduationCap, C.accent],
    handshake: [FaHandshake, C.teal],
    save: [FaSave, C.accent2],
    bug: [FaBug, C.red],
    globe: [FaGlobe, C.teal],
    lock: [FaLock, C.yellow],
    layer: [FaLayerGroup, C.accent],
    clipboard: [FaClipboardList, C.green],
    mobile: [FaMobileAlt, C.pink],
    db: [FaDatabase, C.accent2],
    download: [FaDownload, C.teal],
    x: [FaTimes, C.red],
    arrow: [FaArrowRight, C.white],
    question: [FaQuestion, C.yellow],
    heart: [FaHeart, C.pink],
    star: [FaStar, C.yellow],
    play: [FaPlay, C.green],
    eye: [FaEye, C.accent],
    tiktok: [SiTiktok, C.pink],
    youtube: [SiYoutube, C.red],
    instagram: [SiInstagram, C.accent],
    facebook: [SiFacebook, C.accent2],
    chrome: [SiGooglechrome, C.teal],
    arrowWhite: [FaArrowRight, C.white],
    checkWhite: [FaCheckCircle, C.white],
    rocketWhite: [FaRocket, C.white],
  };

  for (const [k, [Icon, color]] of Object.entries(iconMap)) {
    icons[k] = await iconB64(Icon, `#${color}`);
  }

  // ── Helper: add slide with bg ──
  function addSlide(useBg = "dark") {
    const s = pres.addSlide();
    if (useBg === "accent") s.background = { data: accentBgData };
    else s.background = { data: bgData };
    return s;
  }

  // ── Helper: section title ──
  function sectionTitle(s, moduleNum, title, subtitle, icon) {
    if (icon) s.addImage({ data: icons[icon], x: 4.25, y: 0.8, w: 1.5, h: 1.5 });
    s.addText(`MODULE ${moduleNum}`, { x: 0.5, y: icon ? 2.5 : 1.5, w: 9, h: 0.6, fontSize: 16, color: C.teal, bold: true, align: "center", charSpacing: 8, fontFace: "Calibri" });
    s.addText(title, { x: 0.5, y: icon ? 3.1 : 2.2, w: 9, h: 1, fontSize: 40, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(subtitle, { x: 1.5, y: icon ? 4.2 : 3.4, w: 7, h: 0.6, fontSize: 16, color: C.gray, align: "center", fontFace: "Calibri" });
  }

  // ── Helper: card ──
  function card(s, x, y, w, h, fillColor = C.bgCard) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fillColor }, rectRadius: 0.15, shadow: mkShadow() });
  }

  // ── Helper: icon in circle ──
  function iconCircle(s, iconKey, x, y, size = 0.6, bgColor = C.bgLight) {
    s.addShape(pres.shapes.OVAL, { x: x - 0.05, y: y - 0.05, w: size + 0.1, h: size + 0.1, fill: { color: bgColor } });
    s.addImage({ data: icons[iconKey], x: x + 0.05, y: y + 0.05, w: size - 0.1, h: size - 0.1 });
  }

  // ══════════════════════════════════════════════════
  // SLIDE 1: COVER
  // ══════════════════════════════════════════════════
  let s = addSlide("accent");
  s.addText("AI VIBE CODING", { x: 0.5, y: 1.2, w: 9, h: 1.2, fontSize: 52, color: C.white, bold: true, align: "center", fontFace: "Calibri", charSpacing: 4 });
  s.addText("Từ Zero đến Sản phẩm Thực tế", { x: 0.5, y: 2.5, w: 9, h: 0.8, fontSize: 28, color: "E0E7FF", align: "center", fontFace: "Calibri" });
  s.addShape(pres.shapes.LINE, { x: 3.5, y: 3.5, w: 3, h: 0, line: { color: C.white, width: 2 } });
  s.addText("Dành cho người không biết code", { x: 0.5, y: 3.8, w: 9, h: 0.6, fontSize: 18, color: "C7D2FE", align: "center", fontFace: "Calibri", italic: true });
  s.addImage({ data: icons.rocketWhite, x: 4.5, y: 4.5, w: 1, h: 1 });

  // ══════════════════════════════════════════════════
  // SLIDE 2: ABOUT
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Về giáo trình này", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Left column
  card(s, 0.5, 1.3, 4.3, 3.8);
  s.addImage({ data: icons.grad, x: 2.2, y: 1.6, w: 0.8, h: 0.8 });
  s.addText("Được xây từ kinh nghiệm thực tế", { x: 0.8, y: 2.5, w: 3.7, h: 0.5, fontSize: 16, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "14+ automation skills Shopify", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Hệ thống xử lý video tự động", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Dashboard quản lý đa nền tảng", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Social media publisher đa kênh", options: { bullet: true, color: C.lightGray } },
  ], { x: 1.0, y: 3.1, w: 3.5, h: 1.8, fontSize: 13, fontFace: "Calibri" });
  // Right column
  card(s, 5.2, 1.3, 4.3, 3.8);
  s.addImage({ data: icons.users, x: 6.9, y: 1.6, w: 0.8, h: 0.8 });
  s.addText("Dành cho ai?", { x: 5.5, y: 2.5, w: 3.7, h: 0.5, fontSize: 16, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Không cần biết code", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Không cần background IT", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Chỉ cần có ý tưởng", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Và tinh thần sẵn sàng thử", options: { bullet: true, color: C.lightGray } },
  ], { x: 5.7, y: 3.1, w: 3.5, h: 1.8, fontSize: 13, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 3: VẤN ĐỀ
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Tại sao cần Vibe Coding?", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Problem cards
  const problems = [
    { icon: "x", title: "Thuê dev", desc: "Tốn $3,000-$10,000+\n1-3 tháng chờ đợi\nPhụ thuộc người khác", color: C.red },
    { icon: "x", title: "No-Code tools", desc: "Bị giới hạn template\nKhó tùy chỉnh sâu\nChi phí hàng tháng cao", color: C.orange },
    { icon: "check", title: "Vibe Coding", desc: "Chi phí $20/tháng\n1-3 ngày có sản phẩm\nBạn kiểm soát 100%", color: C.green },
  ];
  problems.forEach((p, i) => {
    const x = 0.5 + i * 3.15;
    card(s, x, 1.3, 2.9, 3.5);
    iconCircle(s, p.icon, x + 1.1, 1.6, 0.7, C.bgLight);
    s.addText(p.title, { x: x + 0.2, y: 2.5, w: 2.5, h: 0.5, fontSize: 18, color: p.color, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(p.desc, { x: x + 0.3, y: 3.1, w: 2.3, h: 1.5, fontSize: 12, color: C.lightGray, align: "center", fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 4: AGENDA
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Nội dung khóa học", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const modules = [
    { num: "01", title: "Làm quen với AI", desc: "AI là gì, cài đặt Claude Code,\nnghệ thuật prompting", icon: "robot", color: C.accent },
    { num: "02", title: "Dự án: Social Media Manager", desc: "Thiết kế, xây giao diện, kết nối API,\nanalytics, tự động hóa", icon: "chart", color: C.teal },
    { num: "03", title: "Best Practices", desc: "Quản lý dự án, debug,\ndeploy lên internet", icon: "rocket", color: C.pink },
  ];
  modules.forEach((m, i) => {
    const x = 0.5 + i * 3.15;
    card(s, x, 1.3, 2.9, 3.8);
    s.addText(m.num, { x: x + 0.3, y: 1.5, w: 2.3, h: 0.7, fontSize: 36, color: m.color, bold: true, fontFace: "Calibri" });
    iconCircle(s, m.icon, x + 2.0, 1.55, 0.55, C.bgLight);
    s.addText(m.title, { x: x + 0.3, y: 2.3, w: 2.3, h: 0.6, fontSize: 16, color: C.white, bold: true, fontFace: "Calibri" });
    s.addText(m.desc, { x: x + 0.3, y: 3.0, w: 2.3, h: 1.2, fontSize: 12, color: C.lightGray, fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 5: THỜI LƯỢNG
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Thời lượng khóa học", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addTable([
    [
      { text: "Module", options: { fill: { color: C.accent }, color: C.white, bold: true, fontSize: 14 } },
      { text: "Bài giảng", options: { fill: { color: C.accent }, color: C.white, bold: true, fontSize: 14 } },
      { text: "Thực hành", options: { fill: { color: C.accent }, color: C.white, bold: true, fontSize: 14 } },
      { text: "Tổng", options: { fill: { color: C.accent }, color: C.white, bold: true, fontSize: 14 } },
    ],
    [
      { text: "Module 1: Làm quen AI", options: { color: C.white, fontSize: 13 } },
      { text: "2h15m", options: { color: C.lightGray, fontSize: 13 } },
      { text: "1h30m", options: { color: C.lightGray, fontSize: 13 } },
      { text: "4h15m", options: { color: C.teal, bold: true, fontSize: 13 } },
    ],
    [
      { text: "Module 2: Social Media Manager", options: { color: C.white, fontSize: 13 } },
      { text: "7h", options: { color: C.lightGray, fontSize: 13 } },
      { text: "5h", options: { color: C.lightGray, fontSize: 13 } },
      { text: "13h", options: { color: C.teal, bold: true, fontSize: 13 } },
    ],
    [
      { text: "Module 3: Best Practices", options: { color: C.white, fontSize: 13 } },
      { text: "2h30m", options: { color: C.lightGray, fontSize: 13 } },
      { text: "1h30m", options: { color: C.lightGray, fontSize: 13 } },
      { text: "4h30m", options: { color: C.teal, bold: true, fontSize: 13 } },
    ],
    [
      { text: "TỔNG CỘNG", options: { fill: { color: C.bgLight }, color: C.white, bold: true, fontSize: 14 } },
      { text: "~12h", options: { fill: { color: C.bgLight }, color: C.lightGray, bold: true, fontSize: 14 } },
      { text: "~8h", options: { fill: { color: C.bgLight }, color: C.lightGray, bold: true, fontSize: 14 } },
      { text: "~22h", options: { fill: { color: C.bgLight }, color: C.yellow, bold: true, fontSize: 14 } },
    ],
  ], { x: 0.8, y: 1.2, w: 8.4, colW: [3.5, 1.6, 1.6, 1.6], border: { pt: 0.5, color: C.bgLight }, fill: { color: C.bgCard } });

  // Format options
  card(s, 0.8, 3.6, 2.5, 1.6);
  s.addText("Intensive", { x: 0.8, y: 3.7, w: 2.5, h: 0.4, fontSize: 14, color: C.accent, bold: true, align: "center", fontFace: "Calibri" });
  s.addText("3 ngày x 8h", { x: 0.8, y: 4.1, w: 2.5, h: 0.4, fontSize: 16, color: C.white, align: "center", fontFace: "Calibri" });
  s.addText("Cuối tuần", { x: 0.8, y: 4.5, w: 2.5, h: 0.4, fontSize: 12, color: C.gray, align: "center", fontFace: "Calibri" });

  card(s, 3.75, 3.6, 2.5, 1.6);
  s.addText("Standard", { x: 3.75, y: 3.7, w: 2.5, h: 0.4, fontSize: 14, color: C.teal, bold: true, align: "center", fontFace: "Calibri" });
  s.addText("6 buổi x 4h", { x: 3.75, y: 4.1, w: 2.5, h: 0.4, fontSize: 16, color: C.white, align: "center", fontFace: "Calibri" });
  s.addText("Tối + Weekend", { x: 3.75, y: 4.5, w: 2.5, h: 0.4, fontSize: 12, color: C.gray, align: "center", fontFace: "Calibri" });

  card(s, 6.7, 3.6, 2.5, 1.6);
  s.addText("Part-time", { x: 6.7, y: 3.7, w: 2.5, h: 0.4, fontSize: 14, color: C.pink, bold: true, align: "center", fontFace: "Calibri" });
  s.addText("10 buổi x 2.5h", { x: 6.7, y: 4.1, w: 2.5, h: 0.4, fontSize: 16, color: C.white, align: "center", fontFace: "Calibri" });
  s.addText("Sau giờ làm", { x: 6.7, y: 4.5, w: 2.5, h: 0.4, fontSize: 12, color: C.gray, align: "center", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 6: MODULE 1 TITLE
  // ══════════════════════════════════════════════════
  s = addSlide("accent");
  sectionTitle(s, "1", "Làm quen với AI", "3 bài  |  4 giờ 15 phút  |  Từ zero đến viết prompt chuyên nghiệp", "robot");

  // ══════════════════════════════════════════════════
  // SLIDE 7: AI LÀ GÌ?
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("AI là gì?", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.3, 9, 1.5);
  s.addImage({ data: icons.robot, x: 1, y: 1.5, w: 0.9, h: 0.9 });
  s.addText("AI = Đồng nghiệp biết code, làm việc 24/7", { x: 2.2, y: 1.4, w: 6.5, h: 0.6, fontSize: 22, color: C.white, bold: true, fontFace: "Calibri" });
  s.addText("Biết viết code, thiết kế, viết content, phân tích data — và trả lời trong vài giây", { x: 2.2, y: 2.0, w: 6.5, h: 0.5, fontSize: 14, color: C.gray, fontFace: "Calibri" });

  // What you need
  const needs = [
    { icon: "check", text: "Biết mình muốn gì" },
    { icon: "check", text: "Nói cho AI hiểu" },
    { icon: "check", text: "Kiểm tra kết quả" },
  ];
  needs.forEach((n, i) => {
    const x = 0.5 + i * 3.15;
    card(s, x, 3.2, 2.9, 1.5);
    s.addImage({ data: icons[n.icon], x: x + 1.1, y: 3.4, w: 0.5, h: 0.5 });
    s.addText(n.text, { x: x + 0.2, y: 4.0, w: 2.5, h: 0.5, fontSize: 14, color: C.white, align: "center", fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 8: NO-CODE vs VIBE CODE
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("No-Code  vs  Vibe Code", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // No-Code card
  card(s, 0.5, 1.2, 4.2, 3.8);
  s.addText("No-Code (Wix, Bubble...)", { x: 0.5, y: 1.3, w: 4.2, h: 0.5, fontSize: 18, color: C.orange, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Kéo thả template có sẵn", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Bị giới hạn khả năng tùy chỉnh", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Tính năng phức tạp? Phải thuê dev", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Chi phí $50-$200/tháng", options: { bullet: true, color: C.lightGray } },
  ], { x: 0.8, y: 2.0, w: 3.5, h: 2.5, fontSize: 14, fontFace: "Calibri" });
  // Vibe Code card
  card(s, 5.3, 1.2, 4.2, 3.8);
  s.addText("Vibe Code (Claude Code)", { x: 5.3, y: 1.3, w: 4.2, h: 0.5, fontSize: 18, color: C.green, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Nói ý tưởng → AI code cho bạn", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Tùy chỉnh không giới hạn", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Tính năng gì cũng được", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Chi phí $20/tháng", options: { bullet: true, color: C.lightGray } },
  ], { x: 5.6, y: 2.0, w: 3.5, h: 2.5, fontSize: 14, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 9: SO SÁNH CHI PHÍ
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("So sánh chi phí & thời gian", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addChart(pres.charts.BAR, [
    { name: "Chi phí ($)", labels: ["Thuê Dev", "No-Code (1 năm)", "Vibe Code (1 năm)"], values: [5000, 1200, 240] }
  ], {
    x: 0.5, y: 1.2, w: 4.5, h: 3.5, barDir: "col",
    showTitle: true, title: "Chi phí ($)", titleColor: C.white, titleFontSize: 14,
    chartColors: [C.accent],
    chartArea: { fill: { color: C.bgCard }, roundedCorners: true },
    catAxisLabelColor: C.gray, valAxisLabelColor: C.gray,
    valGridLine: { color: C.bgLight, size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: C.white,
    showLegend: false,
  });
  s.addChart(pres.charts.BAR, [
    { name: "Thời gian (ngày)", labels: ["Thuê Dev", "No-Code", "Vibe Code"], values: [60, 14, 3] }
  ], {
    x: 5.3, y: 1.2, w: 4.5, h: 3.5, barDir: "col",
    showTitle: true, title: "Thời gian (ngày)", titleColor: C.white, titleFontSize: 14,
    chartColors: [C.teal],
    chartArea: { fill: { color: C.bgCard }, roundedCorners: true },
    catAxisLabelColor: C.gray, valAxisLabelColor: C.gray,
    valGridLine: { color: C.bgLight, size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: C.white,
    showLegend: false,
  });

  // ══════════════════════════════════════════════════
  // SLIDE 10: 4 AI PHỔ BIẾN
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("4 AI phổ biến & Thế mạnh", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const ais = [
    { name: "Claude Code", role: "Lập trình viên", desc: "Viết code, xây hệ thống\nKết nối API, deploy", icon: "code", color: C.accent },
    { name: "Gemini", role: "Designer", desc: "Thiết kế giao diện\nBrainstorm, phối màu", icon: "paint", color: C.teal },
    { name: "Lovable", role: "UI Builder", desc: "Tạo UI hoàn chỉnh\nPrototype nhanh", icon: "layer", color: C.pink },
    { name: "ChatGPT", role: "Nhà nghiên cứu", desc: "Nghiên cứu, viết content\nPhân tích, tóm tắt", icon: "search", color: C.yellow },
  ];
  ais.forEach((a, i) => {
    const x = 0.3 + i * 2.4;
    card(s, x, 1.2, 2.2, 3.8);
    iconCircle(s, a.icon, x + 0.75, 1.5, 0.7, C.bgLight);
    s.addText(a.name, { x: x + 0.1, y: 2.4, w: 2.0, h: 0.4, fontSize: 15, color: a.color, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(a.role, { x: x + 0.1, y: 2.8, w: 2.0, h: 0.3, fontSize: 12, color: C.white, align: "center", fontFace: "Calibri" });
    s.addShape(pres.shapes.LINE, { x: x + 0.5, y: 3.2, w: 1.2, h: 0, line: { color: C.bgLight, width: 1 } });
    s.addText(a.desc, { x: x + 0.15, y: 3.4, w: 1.9, h: 1.2, fontSize: 11, color: C.gray, align: "center", fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 11: MULTI-AI WORKFLOW
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Multi-AI Workflow", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Flow: Ý tưởng → ChatGPT → Lovable → Claude Code → Sản phẩm
  const flow = [
    { label: "Ý tưởng\ncủa bạn", icon: "bulb", color: C.yellow, x: 0.3 },
    { label: "ChatGPT\nNghiên cứu", icon: "search", color: C.green, x: 2.2 },
    { label: "Lovable\nThiết kế UI", icon: "paint", color: C.pink, x: 4.1 },
    { label: "Claude Code\nCode logic", icon: "code", color: C.accent, x: 6.0 },
    { label: "Sản phẩm\nhoàn chỉnh!", icon: "rocket", color: C.teal, x: 7.9 },
  ];
  flow.forEach((f, i) => {
    card(s, f.x, 1.8, 1.7, 2.2);
    iconCircle(s, f.icon, f.x + 0.5, 2.0, 0.6, C.bgLight);
    s.addText(f.label, { x: f.x + 0.1, y: 2.8, w: 1.5, h: 0.9, fontSize: 12, color: C.white, align: "center", fontFace: "Calibri" });
    if (i < flow.length - 1) {
      s.addImage({ data: icons.arrowWhite, x: f.x + 1.75, y: 2.7, w: 0.35, h: 0.35 });
    }
  });
  s.addText("Mỗi AI giỏi 1 thứ → Phối hợp = Kết quả tốt nhất", { x: 0.5, y: 4.3, w: 9, h: 0.5, fontSize: 16, color: C.teal, bold: true, align: "center", fontFace: "Calibri", italic: true });

  // ══════════════════════════════════════════════════
  // SLIDE 12: SETUP CLAUDE CODE
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Setup Claude Code", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const steps = [
    { num: "1", title: "Tạo tài khoản", desc: "Vào claude.ai → Sign Up" },
    { num: "2", title: "Chọn plan", desc: "Pro $20/tháng (khuyến nghị)" },
    { num: "3", title: "Cài ứng dụng", desc: "Download Claude Desktop" },
    { num: "4", title: "Chat đầu tiên", desc: '"Tạo trang giới thiệu bản thân"' },
  ];
  steps.forEach((st, i) => {
    const y = 1.2 + i * 1.05;
    card(s, 0.5, y, 9, 0.9);
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.15, w: 0.6, h: 0.6, fill: { color: C.accent } });
    s.addText(st.num, { x: 0.8, y: y + 0.15, w: 0.6, h: 0.6, fontSize: 20, color: C.white, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });
    s.addText(st.title, { x: 1.7, y: y + 0.1, w: 3, h: 0.4, fontSize: 16, color: C.white, bold: true, fontFace: "Calibri" });
    s.addText(st.desc, { x: 1.7, y: y + 0.45, w: 7, h: 0.4, fontSize: 13, color: C.gray, fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 13: FRAMEWORK CIAO
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Framework CIAO", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addText("Công thức viết prompt hiệu quả", { x: 0.5, y: 0.9, w: 9, h: 0.4, fontSize: 16, color: C.gray, fontFace: "Calibri" });
  const ciao = [
    { letter: "C", name: "Context", desc: "Bối cảnh", example: '"Tôi đang xây app\nquản lý kênh social"', color: C.accent },
    { letter: "I", name: "Intent", desc: "Ý định", example: '"Tôi muốn thêm trang\nhiển thị followers"', color: C.accent2 },
    { letter: "A", name: "Action", desc: "Hành động", example: '"Tạo trang mới với\nbiểu đồ line chart"', color: C.teal },
    { letter: "O", name: "Output", desc: "Kết quả", example: '"Hiển thị data\n7 ngày gần nhất"', color: C.green },
  ];
  ciao.forEach((c, i) => {
    const x = 0.3 + i * 2.4;
    card(s, x, 1.5, 2.2, 3.4);
    s.addShape(pres.shapes.OVAL, { x: x + 0.7, y: 1.7, w: 0.8, h: 0.8, fill: { color: c.color } });
    s.addText(c.letter, { x: x + 0.7, y: 1.7, w: 0.8, h: 0.8, fontSize: 32, color: C.white, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });
    s.addText(c.name, { x: x + 0.1, y: 2.6, w: 2.0, h: 0.4, fontSize: 16, color: c.color, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(c.desc, { x: x + 0.1, y: 3.0, w: 2.0, h: 0.3, fontSize: 12, color: C.gray, align: "center", fontFace: "Calibri" });
    s.addText(c.example, { x: x + 0.15, y: 3.5, w: 1.9, h: 1.0, fontSize: 11, color: C.lightGray, align: "center", fontFace: "Calibri", italic: true });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 14: PROMPT TỆ vs TỐT
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Prompt tệ  vs  Prompt tốt", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Bad
  card(s, 0.5, 1.2, 4.2, 1.5);
  s.addImage({ data: icons.x, x: 0.8, y: 1.4, w: 0.5, h: 0.5 });
  s.addText("Prompt tệ", { x: 1.5, y: 1.3, w: 2, h: 0.4, fontSize: 14, color: C.red, bold: true, fontFace: "Calibri" });
  s.addText('"Làm cái dashboard"', { x: 1.5, y: 1.8, w: 3, h: 0.5, fontSize: 16, color: C.lightGray, fontFace: "Calibri", italic: true });
  // Good
  card(s, 5.3, 1.2, 4.2, 1.5);
  s.addImage({ data: icons.check, x: 5.6, y: 1.4, w: 0.5, h: 0.5 });
  s.addText("Prompt tốt", { x: 6.3, y: 1.3, w: 2, h: 0.4, fontSize: 14, color: C.green, bold: true, fontFace: "Calibri" });
  s.addText('"Dashboard theo dõi 3 kênh TikTok,\nhiển thị followers và views theo tuần"', { x: 6.3, y: 1.7, w: 3, h: 0.7, fontSize: 13, color: C.lightGray, fontFace: "Calibri", italic: true });
  // More examples
  s.addTable([
    [
      { text: "Prompt tệ", options: { fill: { color: C.bgLight }, color: C.red, bold: true, fontSize: 13 } },
      { text: "Prompt tốt", options: { fill: { color: C.bgLight }, color: C.green, bold: true, fontSize: 13 } },
    ],
    [{ text: '"Tạo trang web"', options: { color: C.lightGray, fontSize: 12, italic: true } }, { text: '"Tạo trang bán giày, 3 trang: Chủ, SP, Liên hệ"', options: { color: C.lightGray, fontSize: 12, italic: true } }],
    [{ text: '"Sửa lỗi"', options: { color: C.lightGray, fontSize: 12, italic: true } }, { text: '"Trang trắng khi mở, lỗi này: [paste lỗi]"', options: { color: C.lightGray, fontSize: 12, italic: true } }],
    [{ text: '"Làm đẹp hơn"', options: { color: C.lightGray, fontSize: 12, italic: true } }, { text: '"Thêm shadow, bo tròn góc, tăng padding"', options: { color: C.lightGray, fontSize: 12, italic: true } }],
  ], { x: 0.8, y: 3.0, w: 8.4, colW: [3.5, 4.9], border: { pt: 0.5, color: C.bgLight }, fill: { color: C.bgCard } });

  // ══════════════════════════════════════════════════
  // SLIDE 15: THỰC HÀNH MODULE 1
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Thực hành Module 1", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addImage({ data: icons.play, x: 4.5, y: 0.5, w: 0.5, h: 0.5 });
  card(s, 0.5, 1.3, 9, 1.2);
  s.addText("Bài tập 1: Trang giới thiệu bản thân", { x: 0.8, y: 1.4, w: 5, h: 0.4, fontSize: 16, color: C.teal, bold: true, fontFace: "Calibri" });
  s.addText('"Tạo trang giới thiệu bản thân, có tên, ảnh, 3 sở thích. Phong cách hiện đại."', { x: 0.8, y: 1.9, w: 8, h: 0.4, fontSize: 13, color: C.lightGray, fontFace: "Calibri", italic: true });
  card(s, 0.5, 2.7, 9, 1.8);
  s.addText("Bài tập 2: Landing page shop online (dùng CIAO)", { x: 0.8, y: 2.8, w: 6, h: 0.4, fontSize: 16, color: C.accent, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "[C] Shop phụ kiện thời trang, đối tượng 18-30", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "[I] Tạo landing page hấp dẫn", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "[A] Hero + sản phẩm + reviews + footer", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "[O] Phong cách hiện đại, tông đen-vàng sang trọng", options: { bullet: true, color: C.lightGray } },
  ], { x: 0.8, y: 3.3, w: 8, h: 1.1, fontSize: 13, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 16: MODULE 2 TITLE
  // ══════════════════════════════════════════════════
  s = addSlide("accent");
  sectionTitle(s, "2", "Social Media Manager", "8 bài  |  13 giờ  |  Xây sản phẩm thực tế từ A đến Z", "chart");

  // ══════════════════════════════════════════════════
  // SLIDE 17: PRODUCT OWNER
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText('Tư duy "Product Owner"', { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.2, 4.2, 2);
  s.addImage({ data: icons.users, x: 1.0, y: 1.4, w: 0.7, h: 0.7 });
  s.addText("BẠN = Sếp", { x: 1.9, y: 1.4, w: 2.5, h: 0.4, fontSize: 20, color: C.accent, bold: true, fontFace: "Calibri" });
  s.addText("Quyết định sản phẩm cần gì\nNhư thế nào, ưu tiên gì", { x: 1.9, y: 1.9, w: 2.5, h: 0.8, fontSize: 13, color: C.lightGray, fontFace: "Calibri" });
  card(s, 5.3, 1.2, 4.2, 2);
  s.addImage({ data: icons.robot, x: 5.8, y: 1.4, w: 0.7, h: 0.7 });
  s.addText("AI = Team Dev", { x: 6.7, y: 1.4, w: 2.5, h: 0.4, fontSize: 20, color: C.teal, bold: true, fontFace: "Calibri" });
  s.addText("Viết code, thiết kế, kết nối\nLàm theo chỉ đạo của bạn", { x: 6.7, y: 1.9, w: 2.5, h: 0.8, fontSize: 13, color: C.lightGray, fontFace: "Calibri" });
  // Analogy
  card(s, 0.5, 3.5, 9, 1.5);
  s.addImage({ data: icons.bulb, x: 1.0, y: 3.7, w: 0.6, h: 0.6 });
  s.addText("Giống chủ quán cà phê:", { x: 1.8, y: 3.7, w: 3, h: 0.4, fontSize: 14, color: C.yellow, bold: true, fontFace: "Calibri" });
  s.addText("Không cần biết trộn xi măng → chỉ cần biết muốn quán trông như thế nào", { x: 1.8, y: 4.2, w: 7, h: 0.4, fontSize: 13, color: C.lightGray, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 18: MVP
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("MVP - Làm ít, Test nhanh", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addText("Minimum Viable Product = Sản phẩm tối thiểu đủ dùng", { x: 0.5, y: 0.9, w: 9, h: 0.4, fontSize: 16, color: C.gray, fontFace: "Calibri" });
  // MVP features
  card(s, 0.5, 1.5, 4.2, 3.2);
  s.addText("MVP (Làm trước)", { x: 0.5, y: 1.6, w: 4.2, h: 0.5, fontSize: 16, color: C.green, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Trang Overview tổng quan", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Kết nối kênh social", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Biểu đồ tăng trưởng", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Top content", options: { bullet: true, color: C.white } },
  ], { x: 0.8, y: 2.2, w: 3.5, h: 2, fontSize: 14, fontFace: "Calibri" });
  // Nice to have
  card(s, 5.3, 1.5, 4.2, 3.2);
  s.addText("Nice-to-have (Làm sau)", { x: 5.3, y: 1.6, w: 4.2, h: 0.5, fontSize: 16, color: C.gray, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "So sánh kênh chi tiết", options: { bullet: true, breakLine: true, color: C.dimText } },
    { text: "Thông báo biến động", options: { bullet: true, breakLine: true, color: C.dimText } },
    { text: "Xuất báo cáo PDF", options: { bullet: true, breakLine: true, color: C.dimText } },
    { text: "Đặt lịch đăng bài", options: { bullet: true, color: C.dimText } },
  ], { x: 5.6, y: 2.2, w: 3.5, h: 2, fontSize: 14, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 19: WIREFRAME
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText('Wireframe bằng lời', { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Mockup wireframe using shapes
  // Sidebar
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.2, w: 1.5, h: 4, fill: { color: C.bgCard }, line: { color: C.bgLight, width: 1 } });
  s.addText("Sidebar\nMenu", { x: 0.5, y: 2.5, w: 1.5, h: 1, fontSize: 12, color: C.gray, align: "center", fontFace: "Calibri" });
  // Header
  s.addShape(pres.shapes.RECTANGLE, { x: 2.2, y: 1.2, w: 7.3, h: 0.6, fill: { color: C.bgCard }, line: { color: C.bgLight, width: 1 } });
  s.addText("Header: Logo + Settings", { x: 2.2, y: 1.2, w: 7.3, h: 0.6, fontSize: 11, color: C.gray, align: "center", valign: "middle", fontFace: "Calibri" });
  // 4 cards
  for (let i = 0; i < 4; i++) {
    s.addShape(pres.shapes.RECTANGLE, { x: 2.2 + i * 1.85, y: 2.0, w: 1.7, h: 0.9, fill: { color: i === 0 ? "2D1B4E" : C.bgCard }, line: { color: i === 0 ? C.accent : C.bgLight, width: 1 } });
  }
  s.addText("TikTok", { x: 2.2, y: 2.0, w: 1.7, h: 0.9, fontSize: 11, color: C.pink, align: "center", valign: "middle", fontFace: "Calibri" });
  s.addText("YouTube", { x: 4.05, y: 2.0, w: 1.7, h: 0.9, fontSize: 11, color: C.red, align: "center", valign: "middle", fontFace: "Calibri" });
  s.addText("Instagram", { x: 5.9, y: 2.0, w: 1.7, h: 0.9, fontSize: 11, color: C.accent, align: "center", valign: "middle", fontFace: "Calibri" });
  s.addText("Tổng", { x: 7.75, y: 2.0, w: 1.7, h: 0.9, fontSize: 11, color: C.teal, align: "center", valign: "middle", fontFace: "Calibri" });
  // Chart area
  s.addShape(pres.shapes.RECTANGLE, { x: 2.2, y: 3.1, w: 7.3, h: 1.5, fill: { color: C.bgCard }, line: { color: C.bgLight, width: 1 } });
  s.addText("Biểu đồ Followers 30 ngày", { x: 2.2, y: 3.1, w: 7.3, h: 1.5, fontSize: 13, color: C.gray, align: "center", valign: "middle", fontFace: "Calibri" });
  // Table area
  s.addShape(pres.shapes.RECTANGLE, { x: 2.2, y: 4.8, w: 7.3, h: 0.6, fill: { color: C.bgCard }, line: { color: C.bgLight, width: 1 } });
  s.addText("Top Content Table", { x: 2.2, y: 4.8, w: 7.3, h: 0.6, fontSize: 11, color: C.gray, align: "center", valign: "middle", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 20: KHỞI TẠO DỰ ÁN
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Khởi tạo dự án", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.2, 9, 2.2);
  s.addText("Prompt đầu tiên:", { x: 0.8, y: 1.3, w: 3, h: 0.4, fontSize: 14, color: C.teal, bold: true, fontFace: "Calibri" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.8, w: 8.4, h: 1.2, fill: { color: "1E1E3A" } });
  s.addText('"Tạo dự án cho social media dashboard.\nTôi muốn theo dõi các kênh social của mình.\nDùng data giả trước, kết nối API thực sau.\nSau khi tạo xong, chạy cho tôi xem."', { x: 1.0, y: 1.9, w: 8, h: 1, fontSize: 14, color: C.lightGray, fontFace: "Calibri", italic: true });

  s.addText("Lưu ý: Bạn KHÔNG nói 'Tạo project Next.js'. Nói tự nhiên, AI tự chọn công nghệ.", { x: 0.8, y: 3.6, w: 8.4, h: 0.4, fontSize: 13, color: C.yellow, fontFace: "Calibri" });

  // Process
  const process = ["AI chọn\ncông nghệ", "Tạo file\n& thư mục", "Cài đặt\ncông cụ", "Chạy\nserver", "Mở trình\nduyệt"];
  process.forEach((p, i) => {
    const x = 0.3 + i * 1.95;
    card(s, x, 4.2, 1.7, 1.1);
    s.addText(p, { x: x + 0.1, y: 4.3, w: 1.5, h: 0.9, fontSize: 11, color: C.white, align: "center", valign: "middle", fontFace: "Calibri" });
    if (i < process.length - 1) s.addImage({ data: icons.arrowWhite, x: x + 1.75, y: 4.55, w: 0.2, h: 0.2 });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 21: CẤU TRÚC THƯ MỤC
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Cấu trúc thư mục = Ngôi nhà", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.2, 4.5, 3.8);
  s.addText("Thư mục dự án", { x: 0.5, y: 1.3, w: 4.5, h: 0.5, fontSize: 16, color: C.teal, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "social-media-manager/     ← Ngôi nhà", options: { breakLine: true, color: C.white, bold: true } },
    { text: "  src/                     ← Các phòng", options: { breakLine: true, color: C.lightGray } },
    { text: "    app/                   ← Phòng chính", options: { breakLine: true, color: C.lightGray } },
    { text: "      page.tsx             ← Trang chủ", options: { breakLine: true, color: C.gray } },
    { text: "    components/            ← Nội thất", options: { breakLine: true, color: C.lightGray } },
    { text: "  package.json             ← Danh sách vật liệu", options: { color: C.lightGray } },
  ], { x: 0.8, y: 1.9, w: 4, h: 2.8, fontSize: 12, fontFace: "Consolas" });

  card(s, 5.3, 1.2, 4.2, 3.8);
  s.addImage({ data: icons.bulb, x: 7.0, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Bạn chỉ cần biết:", { x: 5.5, y: 2.2, w: 3.8, h: 0.4, fontSize: 16, color: C.yellow, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "src/app/ = nơi chứa các trang", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "src/components/ = các phần giao diện", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Không cần nhớ chi tiết!", options: { bullet: true, color: C.teal } },
  ], { x: 5.6, y: 2.8, w: 3.7, h: 1.5, fontSize: 13, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 22-25: MULTI-AI WORKFLOW CHI TIẾT
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Phối hợp Multi-AI", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // 3 steps
  const multiSteps = [
    { num: "1", title: "Thiết kế với Lovable/Gemini", desc: "Mô tả UI → nhận giao diện đẹp\nNhanh, nhiều template, chuyên về design", icon: "paint", color: C.pink },
    { num: "2", title: "Mang về Claude Code", desc: 'Export code → "Tích hợp giao diện\nnày vào dự án của tôi"', icon: "code", color: C.accent },
    { num: "3", title: "Iterate & hoàn thiện", desc: "Sửa UI → Lovable\nSửa logic → Claude Code\nLặp lại đến khi hoàn hảo", icon: "rocket", color: C.teal },
  ];
  multiSteps.forEach((st, i) => {
    const y = 1.2 + i * 1.4;
    card(s, 0.5, y, 9, 1.2);
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: st.color } });
    s.addText(st.num, { x: 0.8, y: y + 0.25, w: 0.6, h: 0.6, fontSize: 22, color: C.white, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });
    s.addImage({ data: icons[st.icon], x: 1.7, y: y + 0.25, w: 0.6, h: 0.6 });
    s.addText(st.title, { x: 2.5, y: y + 0.1, w: 4, h: 0.4, fontSize: 16, color: C.white, bold: true, fontFace: "Calibri" });
    s.addText(st.desc, { x: 2.5, y: y + 0.5, w: 6.5, h: 0.6, fontSize: 12, color: C.lightGray, fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 23: API LÀ GÌ
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("API là gì?", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Waiter analogy flow
  const apiFlow = [
    { label: "Bạn\n(Khách)", icon: "users", x: 0.5 },
    { label: "API\n(Waiter)", icon: "handshake", x: 3.0 },
    { label: "TikTok\nYouTube\n(Bếp)", icon: "db", x: 5.5 },
  ];
  apiFlow.forEach((f, i) => {
    card(s, f.x, 1.3, 2.2, 2.2);
    iconCircle(s, f.icon, f.x + 0.7, 1.5, 0.7, C.bgLight);
    s.addText(f.label, { x: f.x + 0.1, y: 2.4, w: 2, h: 0.9, fontSize: 14, color: C.white, align: "center", fontFace: "Calibri" });
    if (i < apiFlow.length - 1) {
      s.addImage({ data: icons.arrowWhite, x: f.x + 2.35, y: 2.2, w: 0.4, h: 0.4 });
    }
  });
  s.addText('"Cho tôi số followers kênh @example"', { x: 1.0, y: 1.7, w: 3, h: 0.4, fontSize: 11, color: C.teal, align: "center", fontFace: "Calibri", italic: true });
  s.addText('"125,000 followers"', { x: 3.5, y: 3.0, w: 3, h: 0.3, fontSize: 11, color: C.green, align: "center", fontFace: "Calibri", italic: true });
  // Key point
  card(s, 0.5, 3.8, 9, 1.2);
  s.addText("Bạn gọi qua API → API mang data về → App hiển thị", { x: 0.5, y: 3.8, w: 9, h: 0.6, fontSize: 18, color: C.white, align: "center", fontFace: "Calibri", bold: true });
  s.addText("Giống ATM: bạn bấm nút, ATM kết nối ngân hàng, đưa tiền cho bạn", { x: 0.5, y: 4.4, w: 9, h: 0.4, fontSize: 13, color: C.gray, align: "center", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 24: API GỐC vs TRUNG GIAN
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("API gốc  vs  Dịch vụ trung gian", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.2, 4.2, 3.5);
  s.addText("API gốc (Phức tạp)", { x: 0.5, y: 1.3, w: 4.2, h: 0.5, fontSize: 16, color: C.red, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Mỗi platform 1 cách khác nhau", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Phải đăng ký developer account", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "OAuth phức tạp", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Chờ xét duyệt vài tuần", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Dành cho NÂNG CAO", options: { bullet: true, color: C.orange, bold: true } },
  ], { x: 0.8, y: 1.9, w: 3.5, h: 2.5, fontSize: 13, fontFace: "Calibri" });

  card(s, 5.3, 1.2, 4.2, 3.5);
  s.addText("Dịch vụ trung gian (Đơn giản)", { x: 5.3, y: 1.3, w: 4.2, h: 0.5, fontSize: 16, color: C.green, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "1 key → lấy data mọi platform", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Không cần developer account", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Không cần OAuth", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Dùng được ngay", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "DÙNG CÁI NÀY!", options: { bullet: true, color: C.green, bold: true } },
  ], { x: 5.6, y: 1.9, w: 3.5, h: 2.5, fontSize: 13, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 25: KẾT NỐI TIKHUB
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Kết nối TikHub", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const tikSteps = [
    { num: "1", text: "Đăng ký tikhub.io → lấy API key" },
    { num: "2", text: "Cho Claude Code biết key: lưu vào .env" },
    { num: "3", text: "Prompt: Kết nối TikHub lấy data kênh TikTok" },
    { num: "4", text: "Thêm YouTube, Instagram tương tự" },
    { num: "5", text: "Cập nhật dashboard → data thực!" },
  ];
  tikSteps.forEach((st, i) => {
    const y = 1.1 + i * 0.85;
    card(s, 0.5, y, 9, 0.7);
    s.addShape(pres.shapes.OVAL, { x: 0.7, y: y + 0.1, w: 0.5, h: 0.5, fill: { color: C.teal } });
    s.addText(st.num, { x: 0.7, y: y + 0.1, w: 0.5, h: 0.5, fontSize: 16, color: C.white, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });
    s.addText(st.text, { x: 1.5, y: y + 0.1, w: 7.5, h: 0.5, fontSize: 15, color: C.white, valign: "middle", fontFace: "Calibri" });
  });
  card(s, 0.5, 5.4, 9, 0.7, C.bgLight);
  s.addText("1 API key → TikTok + YouTube + Instagram. Không cần OAuth!", { x: 0.5, y: 5.4, w: 9, h: 0.7, fontSize: 14, color: C.green, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 26: DASHBOARD OVERVIEW
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Dashboard với Data thực", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // Simulated dashboard
  const dashCards = [
    { name: "TikTok", val: "125K", pct: "+3.2%", color: C.pink, icon: "tiktok" },
    { name: "YouTube", val: "45K", pct: "+1.1%", color: C.red, icon: "youtube" },
    { name: "Instagram", val: "89K", pct: "-0.5%", color: C.accent, icon: "instagram" },
    { name: "Total", val: "259K", pct: "+2.1%", color: C.teal, icon: "chart" },
  ];
  dashCards.forEach((dc, i) => {
    const x = 0.3 + i * 2.4;
    card(s, x, 1.1, 2.2, 1.5);
    s.addImage({ data: icons[dc.icon], x: x + 0.15, y: 1.2, w: 0.4, h: 0.4 });
    s.addText(dc.name, { x: x + 0.6, y: 1.2, w: 1.4, h: 0.3, fontSize: 12, color: C.gray, fontFace: "Calibri" });
    s.addText(dc.val, { x: x + 0.15, y: 1.65, w: 1.3, h: 0.5, fontSize: 28, color: C.white, bold: true, fontFace: "Calibri" });
    s.addText(dc.pct, { x: x + 1.5, y: 1.7, w: 0.6, h: 0.3, fontSize: 11, color: dc.pct.includes("-") ? C.red : C.green, fontFace: "Calibri" });
  });
  // Chart
  s.addChart(pres.charts.LINE, [
    { name: "TikTok", labels: ["W1","W2","W3","W4"], values: [118,120,122,125] },
    { name: "YouTube", labels: ["W1","W2","W3","W4"], values: [42,43,44,45] },
    { name: "Instagram", labels: ["W1","W2","W3","W4"], values: [90,89.5,89.2,89] },
  ], {
    x: 0.3, y: 2.8, w: 9.4, h: 2.5,
    chartColors: [C.pink, C.red, C.accent],
    chartArea: { fill: { color: C.bgCard }, roundedCorners: true },
    catAxisLabelColor: C.gray, valAxisLabelColor: C.gray,
    valGridLine: { color: C.bgLight, size: 0.5 }, catGridLine: { style: "none" },
    lineSmooth: true, lineSize: 2, showLegend: true, legendPos: "b", legendColor: C.gray,
  });

  // ══════════════════════════════════════════════════
  // SLIDE 27: ANALYTICS
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Analytics & Insights", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  // KPI cards
  const kpis = [
    { label: "Growth Rate", val: "+2.1%", color: C.green },
    { label: "Total Reach", val: "850K", color: C.accent2 },
    { label: "Engagement", val: "4.8%", color: C.teal },
    { label: "Best Platform", val: "TikTok", color: C.pink },
  ];
  kpis.forEach((k, i) => {
    const x = 0.3 + i * 2.4;
    card(s, x, 1.1, 2.2, 1.3);
    s.addText(k.label, { x: x + 0.1, y: 1.2, w: 2, h: 0.3, fontSize: 11, color: C.gray, align: "center", fontFace: "Calibri" });
    s.addText(k.val, { x: x + 0.1, y: 1.5, w: 2, h: 0.6, fontSize: 28, color: k.color, bold: true, align: "center", fontFace: "Calibri" });
  });
  // Comparison chart
  s.addChart(pres.charts.BAR, [
    { name: "Growth", labels: ["TikTok", "YouTube", "Instagram"], values: [3.2, 1.1, -0.5] }
  ], {
    x: 0.3, y: 2.6, w: 5, h: 2.7, barDir: "col",
    chartColors: [C.accent],
    chartArea: { fill: { color: C.bgCard }, roundedCorners: true },
    catAxisLabelColor: C.gray, valAxisLabelColor: C.gray,
    valGridLine: { color: C.bgLight, size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: C.white, showLegend: false,
  });
  // AI Insights box
  card(s, 5.5, 2.6, 4.2, 2.7);
  s.addImage({ data: icons.robot, x: 5.8, y: 2.8, w: 0.5, h: 0.5 });
  s.addText("AI Insights", { x: 6.4, y: 2.8, w: 2, h: 0.4, fontSize: 14, color: C.accent, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "TikTok đang tăng trưởng mạnh nhất", options: { bullet: true, breakLine: true, color: C.green } },
    { text: "Instagram cần cải thiện nội dung", options: { bullet: true, breakLine: true, color: C.red } },
    { text: "Best posting: Thứ 3 & Thứ 5", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Nên tăng frequency trên YouTube", options: { bullet: true, color: C.yellow } },
  ], { x: 5.8, y: 3.4, w: 3.6, h: 1.6, fontSize: 12, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 28: AUTO-SYNC
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Tự động hóa & Thông báo", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const autoFeatures = [
    { icon: "cog", title: "Auto-Sync", desc: "Tự động cập nhật data\nmỗi 1 giờ", color: C.teal },
    { icon: "bell", title: "Thông báo", desc: "Alert khi followers\ntăng/giảm bất thường", color: C.yellow },
    { icon: "calendar", title: "Content Calendar", desc: "Lịch hiển thị\nbài đã đăng theo ngày", color: C.accent },
    { icon: "star", title: "Milestones", desc: "Theo dõi tiến độ\nđạt mục tiêu followers", color: C.pink },
  ];
  autoFeatures.forEach((f, i) => {
    const x = 0.3 + i * 2.4;
    card(s, x, 1.2, 2.2, 3.5);
    iconCircle(s, f.icon, x + 0.7, 1.5, 0.7, C.bgLight);
    s.addText(f.title, { x: x + 0.1, y: 2.4, w: 2, h: 0.4, fontSize: 16, color: f.color, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(f.desc, { x: x + 0.1, y: 2.9, w: 2, h: 1, fontSize: 13, color: C.lightGray, align: "center", fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 29: DEMO SẢN PHẨM
  // ══════════════════════════════════════════════════
  s = addSlide("accent");
  s.addImage({ data: icons.rocketWhite, x: 4.25, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("Demo: Sản phẩm hoàn chỉnh", { x: 0.5, y: 2.5, w: 9, h: 0.8, fontSize: 36, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Dashboard Overview  |  Chi tiết kênh  |  Analytics", options: { breakLine: true, color: "E0E7FF" } },
    { text: "Thông báo  |  Calendar  |  Settings", options: { color: "E0E7FF" } },
  ], { x: 1.5, y: 3.5, w: 7, h: 1, fontSize: 16, align: "center", fontFace: "Calibri" });
  s.addText("Tất cả xây bằng Vibe Coding!", { x: 0.5, y: 4.5, w: 9, h: 0.5, fontSize: 18, color: C.yellow, bold: true, align: "center", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 30: MODULE 3 TITLE
  // ══════════════════════════════════════════════════
  s = addSlide("accent");
  sectionTitle(s, "3", "Best Practices", "3 bài  |  4 giờ 30 phút  |  Kỹ năng để làm việc hiệu quả lâu dài", "rocket");

  // ══════════════════════════════════════════════════
  // SLIDE 31: 1 PROMPT = 1 VIỆC
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("1 Prompt = 1 Việc", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.2, 4.2, 2);
  s.addImage({ data: icons.x, x: 0.8, y: 1.3, w: 0.5, h: 0.5 });
  s.addText("Sai", { x: 1.5, y: 1.3, w: 1, h: 0.4, fontSize: 16, color: C.red, bold: true, fontFace: "Calibri" });
  s.addText('"Tạo dashboard, kết nối API,\nthêm biểu đồ, tạo login,\ndeploy, và thêm dark mode"', { x: 0.8, y: 1.9, w: 3.5, h: 1, fontSize: 13, color: C.lightGray, fontFace: "Calibri", italic: true });

  card(s, 5.3, 1.2, 4.2, 2);
  s.addImage({ data: icons.check, x: 5.6, y: 1.3, w: 0.5, h: 0.5 });
  s.addText("Đúng", { x: 6.3, y: 1.3, w: 1, h: 0.4, fontSize: 16, color: C.green, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "Prompt 1: Tạo layout dashboard", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Prompt 2: Thêm 4 card thống kê", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Prompt 3: Thêm biểu đồ", options: { bullet: true, color: C.lightGray } },
  ], { x: 5.6, y: 1.9, w: 3.7, h: 1, fontSize: 13, fontFace: "Calibri" });

  card(s, 0.5, 3.5, 9, 1.5);
  s.addText("Quy tắc ngón tay cái:", { x: 0.8, y: 3.6, w: 4, h: 0.4, fontSize: 14, color: C.yellow, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "Task < 5 phút → \"Làm đi\"", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Task > 5 phút → \"Lên kế hoạch trước\"", options: { bullet: true, color: C.white } },
  ], { x: 0.8, y: 4.1, w: 8, h: 0.8, fontSize: 14, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 32: GIT = SAVE GAME
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Git = Save Game", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addImage({ data: icons.save, x: 4.5, y: 0.35, w: 0.5, h: 0.5 });
  // Save game analogy
  const gitCmds = [
    { cmd: "Commit", analogy: "= Save Game", desc: "Lưu trạng thái code hiện tại", color: C.green },
    { cmd: "Checkout", analogy: "= Load Game", desc: "Quay lại version đã lưu", color: C.accent2 },
    { cmd: "Push", analogy: "= Upload Save", desc: "Đẩy code lên cloud (GitHub)", color: C.teal },
  ];
  gitCmds.forEach((g, i) => {
    const y = 1.2 + i * 1.2;
    card(s, 0.5, y, 9, 1);
    s.addText(g.cmd, { x: 0.8, y: y + 0.1, w: 2, h: 0.4, fontSize: 20, color: g.color, bold: true, fontFace: "Calibri" });
    s.addText(g.analogy, { x: 2.8, y: y + 0.1, w: 2.5, h: 0.4, fontSize: 16, color: C.white, fontFace: "Calibri" });
    s.addText(g.desc, { x: 0.8, y: y + 0.5, w: 8, h: 0.4, fontSize: 13, color: C.gray, fontFace: "Calibri" });
  });
  card(s, 0.5, 4.8, 9, 0.8, C.bgLight);
  s.addText("Mẹo: Commit thường xuyên. Giống save game - save nhiều không mất gì!", { x: 0.5, y: 4.8, w: 9, h: 0.8, fontSize: 14, color: C.yellow, align: "center", valign: "middle", fontFace: "Calibri", bold: true });

  // ══════════════════════════════════════════════════
  // SLIDE 33: CLAUDE.md & MEMORY
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("CLAUDE.md & Memory", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  card(s, 0.5, 1.2, 4.2, 3.5);
  s.addImage({ data: icons.clipboard, x: 2.2, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("CLAUDE.md", { x: 0.5, y: 2.1, w: 4.2, h: 0.4, fontSize: 18, color: C.accent, bold: true, align: "center", fontFace: "Calibri" });
  s.addText('"Sổ tay" cho DỰ ÁN', { x: 0.5, y: 2.5, w: 4.2, h: 0.3, fontSize: 13, color: C.gray, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Quy tắc: dark mode, tiếng Việt", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Stack: Tailwind, Recharts", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "API: TikHub key ở .env", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "AI đọc tự động mỗi lần mở", options: { bullet: true, color: C.teal } },
  ], { x: 0.8, y: 3.0, w: 3.5, h: 1.5, fontSize: 12, fontFace: "Calibri" });

  card(s, 5.3, 1.2, 4.2, 3.5);
  s.addImage({ data: icons.robot, x: 7.0, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Memory", { x: 5.3, y: 2.1, w: 4.2, h: 0.4, fontSize: 18, color: C.teal, bold: true, align: "center", fontFace: "Calibri" });
  s.addText('"Bộ nhớ" cho BẠN', { x: 5.3, y: 2.5, w: 4.2, h: 0.3, fontSize: 13, color: C.gray, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: '"Tôi thích dark mode"', options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: '"Tôi quản lý 3 kênh TikTok"', options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: '"Sửa luôn, không cần hỏi"', options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Nhớ cho TẤT CẢ dự án", options: { bullet: true, color: C.accent } },
  ], { x: 5.6, y: 3.0, w: 3.5, h: 1.5, fontSize: 12, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 34: DEBUG WORKFLOW
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Debug Workflow", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addImage({ data: icons.bug, x: 4.5, y: 0.35, w: 0.5, h: 0.5 });
  // Flowchart
  const debugSteps = [
    { text: "Gặp lỗi", color: C.red },
    { text: "Copy lỗi đỏ\n(Console F12)", color: C.orange },
    { text: "Paste cho AI:\n\"Sửa giúp tôi\"", color: C.yellow },
    { text: "AI sửa → OK?", color: C.accent },
    { text: "Sản phẩm\nhoạt động!", color: C.green },
  ];
  debugSteps.forEach((d, i) => {
    const x = 0.1 + i * 2;
    card(s, x, 1.3, 1.8, 1.5);
    s.addText(d.text, { x: x + 0.1, y: 1.4, w: 1.6, h: 1.3, fontSize: 13, color: d.color, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });
    if (i < debugSteps.length - 1) {
      s.addImage({ data: icons.arrowWhite, x: x + 1.85, y: 1.85, w: 0.2, h: 0.2 });
    }
  });
  // If loop fails
  card(s, 0.5, 3.2, 9, 2);
  s.addText("Nếu AI sửa mãi không được:", { x: 0.8, y: 3.3, w: 5, h: 0.4, fontSize: 16, color: C.yellow, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "Mô tả lại vấn đề từ đầu, rõ hơn", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Thử AI khác (copy vấn đề → ChatGPT → mang gợi ý về)", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Rollback: quay lại version đang chạy tốt, thử cách khác", options: { bullet: true, color: C.white } },
  ], { x: 0.8, y: 3.8, w: 8, h: 1.2, fontSize: 14, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 35: DEPLOY VERCEL
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Deploy lên Vercel", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addImage({ data: icons.globe, x: 4.5, y: 0.35, w: 0.5, h: 0.5 });
  const deploySteps = [
    { num: "1", title: "Push code lên GitHub", desc: "\"Tạo repo GitHub và đẩy code lên\"" },
    { num: "2", title: "Kết nối Vercel", desc: "vercel.com → Import project → Deploy" },
    { num: "3", title: "Set Environment Variables", desc: "Settings → Env Vars → Thêm API key" },
  ];
  deploySteps.forEach((d, i) => {
    const x = 0.2 + i * 3.3;
    card(s, x, 1.2, 3, 2.5);
    s.addShape(pres.shapes.OVAL, { x: x + 1.15, y: 1.4, w: 0.7, h: 0.7, fill: { color: C.accent } });
    s.addText(d.num, { x: x + 1.15, y: 1.4, w: 0.7, h: 0.7, fontSize: 24, color: C.white, bold: true, align: "center", valign: "middle", fontFace: "Calibri" });
    s.addText(d.title, { x: x + 0.2, y: 2.3, w: 2.6, h: 0.5, fontSize: 16, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(d.desc, { x: x + 0.2, y: 2.8, w: 2.6, h: 0.7, fontSize: 12, color: C.gray, align: "center", fontFace: "Calibri" });
  });
  // Auto deploy
  card(s, 0.5, 4.0, 9, 1.2);
  s.addText("Sau đó: Sửa code → Push → Vercel tự động deploy!", { x: 0.5, y: 4.0, w: 9, h: 0.6, fontSize: 18, color: C.teal, bold: true, align: "center", fontFace: "Calibri" });
  s.addText("Miễn phí cho dự án cá nhân", { x: 0.5, y: 4.6, w: 9, h: 0.4, fontSize: 14, color: C.gray, align: "center", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 36: BẢO MẬT
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Bảo mật API Key", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addImage({ data: icons.lock, x: 4.5, y: 0.35, w: 0.5, h: 0.5 });
  card(s, 0.5, 1.2, 9, 1.5);
  s.addText("API Key = Mật khẩu. KHÔNG share cho ai!", { x: 0.5, y: 1.2, w: 9, h: 0.6, fontSize: 20, color: C.red, bold: true, align: "center", fontFace: "Calibri" });
  s.addText([
    { text: "Lưu trong file .env (máy bạn)", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Thêm .env vào .gitignore (không push lên GitHub)", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Set Environment Variables trên Vercel", options: { bullet: true, color: C.white } },
  ], { x: 1, y: 1.9, w: 8, h: 0.7, fontSize: 13, fontFace: "Calibri" });

  // DOs and DON'Ts
  card(s, 0.5, 3.0, 4.2, 2);
  s.addImage({ data: icons.check, x: 0.8, y: 3.1, w: 0.4, h: 0.4 });
  s.addText("DO", { x: 1.4, y: 3.1, w: 1, h: 0.4, fontSize: 16, color: C.green, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "Lưu key trong .env", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Dùng Environment Variables", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Thay key nếu bị lộ", options: { bullet: true, color: C.lightGray } },
  ], { x: 0.8, y: 3.6, w: 3.5, h: 1.2, fontSize: 12, fontFace: "Calibri" });

  card(s, 5.3, 3.0, 4.2, 2);
  s.addImage({ data: icons.x, x: 5.6, y: 3.1, w: 0.4, h: 0.4 });
  s.addText("DON'T", { x: 6.2, y: 3.1, w: 1.5, h: 0.4, fontSize: 16, color: C.red, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "Đăng key lên Facebook", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Commit key lên GitHub", options: { bullet: true, breakLine: true, color: C.lightGray } },
    { text: "Gửi key qua chat/email", options: { bullet: true, color: C.lightGray } },
  ], { x: 5.6, y: 3.6, w: 3.5, h: 1.2, fontSize: 12, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 37: TỔNG KẾT
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Bạn đã học được gì?", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const summary = [
    { icon: "robot", text: "Hiểu AI & Vibe Coding", color: C.accent },
    { icon: "bulb", text: "Viết prompt hiệu quả (CIAO)", color: C.yellow },
    { icon: "layer", text: "Phối hợp nhiều AI", color: C.pink },
    { icon: "chart", text: "Xây sản phẩm thực tế", color: C.teal },
    { icon: "globe", text: "Deploy lên internet", color: C.green },
    { icon: "save", text: "Quản lý dự án (Git, Memory)", color: C.accent2 },
  ];
  summary.forEach((sm, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.3 + col * 3.2;
    const y = 1.2 + row * 2;
    card(s, x, y, 2.9, 1.7);
    iconCircle(s, sm.icon, x + 1.05, y + 0.2, 0.7, C.bgLight);
    s.addText(sm.text, { x: x + 0.1, y: y + 1.0, w: 2.7, h: 0.5, fontSize: 14, color: sm.color, bold: true, align: "center", fontFace: "Calibri" });
  });

  // ══════════════════════════════════════════════════
  // SLIDE 38: DỰ ÁN TIẾP THEO
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Dự án tiếp theo?", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  const nextProjects = [
    { title: "Shop Online", desc: "Shopify store tự động", icon: "heart", color: C.pink },
    { title: "Tool Quản lý", desc: "Inventory, CRM, Task manager", icon: "clipboard", color: C.teal },
    { title: "Blog / Portfolio", desc: "Trang cá nhân chuyên nghiệp", icon: "globe", color: C.accent },
    { title: "SaaS Product", desc: "Xây sản phẩm, kiếm tiền", icon: "rocket", color: C.yellow },
  ];
  nextProjects.forEach((np, i) => {
    const x = 0.3 + i * 2.4;
    card(s, x, 1.2, 2.2, 3);
    iconCircle(s, np.icon, x + 0.7, 1.5, 0.7, C.bgLight);
    s.addText(np.title, { x: x + 0.1, y: 2.4, w: 2, h: 0.4, fontSize: 16, color: np.color, bold: true, align: "center", fontFace: "Calibri" });
    s.addText(np.desc, { x: x + 0.1, y: 2.9, w: 2, h: 0.8, fontSize: 12, color: C.lightGray, align: "center", fontFace: "Calibri" });
  });
  s.addText("Bạn đã có kỹ năng. Giờ chỉ cần ý tưởng!", { x: 0.5, y: 4.5, w: 9, h: 0.5, fontSize: 16, color: C.teal, bold: true, align: "center", fontFace: "Calibri", italic: true });

  // ══════════════════════════════════════════════════
  // SLIDE 39: CASE STUDY
  // ══════════════════════════════════════════════════
  s = addSlide();
  s.addText("Case Study: Hệ thống 14 Skills Shopify", { x: 0.5, y: 0.3, w: 9, h: 0.7, fontSize: 32, color: C.white, bold: true, fontFace: "Calibri", margin: 0 });
  s.addChart(pres.charts.PIE, [{
    name: "Skills", labels: ["Ads Analysis", "Content", "Products", "Store Setup", "Video", "Social", "Other"],
    values: [15, 15, 15, 10, 20, 15, 10]
  }], {
    x: 0.3, y: 1.2, w: 4.5, h: 3.5,
    showPercent: true, showLegend: true, legendPos: "b", legendColor: C.gray,
    chartColors: [C.accent, C.pink, C.teal, C.accent2, C.yellow, C.green, C.orange],
    chartArea: { fill: { color: C.bgCard }, roundedCorners: true },
    dataLabelColor: C.white,
  });
  card(s, 5.2, 1.2, 4.3, 3.5);
  s.addText("Tất cả xây bằng Vibe Coding:", { x: 5.4, y: 1.3, w: 3.9, h: 0.4, fontSize: 14, color: C.yellow, bold: true, fontFace: "Calibri" });
  s.addText([
    { text: "14 automation skills", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Video Factory (xử lý hàng trăm video/ngày)", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Social Media Publisher", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Dashboard quản lý tổng hợp", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "Product Image Enhancer (AI)", options: { bullet: true, breakLine: true, color: C.white } },
    { text: "0 dòng code viết tay", options: { bullet: true, color: C.green, bold: true } },
  ], { x: 5.4, y: 1.8, w: 3.9, h: 2.5, fontSize: 13, fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 40: Q&A
  // ══════════════════════════════════════════════════
  s = addSlide("accent");
  s.addImage({ data: icons.checkWhite, x: 4.25, y: 1, w: 1.5, h: 1.5 });
  s.addText("Q & A", { x: 0.5, y: 2.8, w: 9, h: 1, fontSize: 52, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
  s.addText("Bạn có câu hỏi nào không?", { x: 0.5, y: 3.8, w: 9, h: 0.6, fontSize: 20, color: "E0E7FF", align: "center", fontFace: "Calibri" });

  // ══════════════════════════════════════════════════
  // SLIDE 41: THANK YOU
  // ══════════════════════════════════════════════════
  s = addSlide("accent");
  s.addText("Cảm ơn bạn!", { x: 0.5, y: 1.2, w: 9, h: 1, fontSize: 52, color: C.white, bold: true, align: "center", fontFace: "Calibri" });
  s.addShape(pres.shapes.LINE, { x: 3.5, y: 2.3, w: 3, h: 0, line: { color: C.white, width: 2 } });
  s.addText("Hãy bắt đầu vibe coding ngay hôm nay", { x: 0.5, y: 2.6, w: 9, h: 0.6, fontSize: 20, color: "E0E7FF", align: "center", fontFace: "Calibri", italic: true });
  s.addText("AI Vibe Coding - Từ Zero đến Sản phẩm Thực tế", { x: 0.5, y: 3.8, w: 9, h: 0.5, fontSize: 16, color: "C7D2FE", align: "center", fontFace: "Calibri" });

  // Write file
  const outPath = "D:/WORK/Claude Desktop/ai-vibe-coding-course/AI-Vibe-Coding-Course.pptx";
  await pres.writeFile({ fileName: outPath });
  console.log(`Created: ${outPath}`);
  console.log(`Total slides: ${pres.slides.length}`);
}

main().catch(console.error);
