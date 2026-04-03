const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

const {
  FaRobot, FaCode, FaRocket, FaPaintBrush, FaSearch,
  FaChartLine, FaCog, FaBell, FaCalendarAlt,
  FaCheckCircle, FaLightbulb, FaGraduationCap,
  FaSave, FaBug, FaGlobe, FaLock, FaLayerGroup,
  FaArrowRight, FaStar, FaPlay, FaTimes
} = require("react-icons/fa");
const { SiTiktok, SiYoutube, SiInstagram } = require("react-icons/si");

// ── Icon helper ──
async function iconB64(Icon, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(Icon, { color, size: String(size) })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ── Apple-inspired Light Color Palette ──
const C = {
  // Backgrounds
  bg: "FFFFFF",           // pure white
  bgCard: "F5F5F7",      // apple gray bg
  bgSubtle: "FBFBFD",    // very light
  bgAccent: "0071E3",    // apple blue
  bgDark: "1D1D1F",      // apple dark text for section slides

  // Text
  text: "1D1D1F",        // primary text
  textSec: "6E6E73",     // secondary text
  textLight: "86868B",   // muted text

  // Accent colors
  blue: "0071E3",        // apple blue
  green: "34C759",       // apple green
  red: "FF3B30",         // apple red
  orange: "FF9500",      // apple orange
  purple: "AF52DE",      // apple purple
  pink: "FF2D55",        // apple pink
  teal: "5AC8FA",        // apple teal
  indigo: "5856D6",      // apple indigo

  // UI
  border: "D2D2D7",      // light border
  cardShadow: "8E8E93",  // shadow color
};

const mkShadow = () => ({ type: "outer", blur: 12, offset: 2, angle: 270, color: "000000", opacity: 0.08 });

// ── Gradient backgrounds ──
async function makeWhiteBg(w = 1920, h = 1080) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F5F5F7"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <circle cx="${w-100}" cy="100" r="600" fill="#0071E3" opacity="0.03"/>
    <circle cx="100" cy="${h-100}" r="500" fill="#AF52DE" opacity="0.03"/>
  </svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function makeHeroBg(w = 1920, h = 1080) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1D1D1F"/>
      <stop offset="100%" stop-color="#2C2C2E"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <circle cx="300" cy="200" r="500" fill="#0071E3" opacity="0.08"/>
    <circle cx="${w-200}" cy="${h-200}" r="600" fill="#AF52DE" opacity="0.06"/>
    <circle cx="${w/2}" cy="${h/2}" r="400" fill="#5AC8FA" opacity="0.04"/>
  </svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function makeBlueBg(w = 1920, h = 1080) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0071E3"/>
      <stop offset="50%" stop-color="#5856D6"/>
      <stop offset="100%" stop-color="#AF52DE"/>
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
  pres.title = "AI Vibe Coding";

  const whiteBg = await makeWhiteBg();
  const heroBg = await makeHeroBg();
  const blueBg = await makeBlueBg();

  // Pre-render icons
  const I = {};
  const iconDefs = {
    robot: [FaRobot, C.blue], code: [FaCode, C.indigo], rocket: [FaRocket, C.purple],
    paint: [FaPaintBrush, C.orange], search: [FaSearch, C.teal], chart: [FaChartLine, C.blue],
    cog: [FaCog, C.textSec], bell: [FaBell, C.orange], calendar: [FaCalendarAlt, C.purple],
    check: [FaCheckCircle, C.green], bulb: [FaLightbulb, C.orange], grad: [FaGraduationCap, C.blue],
    save: [FaSave, C.indigo], bug: [FaBug, C.red], globe: [FaGlobe, C.blue],
    lock: [FaLock, C.orange], layer: [FaLayerGroup, C.pink], arrow: [FaArrowRight, C.blue],
    star: [FaStar, C.orange], play: [FaPlay, C.green], x: [FaTimes, C.red],
    tiktok: [SiTiktok, C.text], youtube: [SiYoutube, C.red], instagram: [SiInstagram, C.purple],
    arrowW: [FaArrowRight, "#FFFFFF"], rocketW: [FaRocket, "#FFFFFF"], checkW: [FaCheckCircle, "#FFFFFF"],
    robotW: [FaRobot, "#FFFFFF"], chartW: [FaChartLine, "#FFFFFF"],
  };
  for (const [k, [Ic, col]] of Object.entries(iconDefs)) {
    I[k] = await iconB64(Ic, col.startsWith("#") ? col : `#${col}`);
  }

  // ── Helpers ──
  const light = (bg) => { const s = pres.addSlide(); s.background = { data: bg || whiteBg }; return s; };
  const dark = () => { const s = pres.addSlide(); s.background = { data: heroBg }; return s; };
  const hero = () => { const s = pres.addSlide(); s.background = { data: blueBg }; return s; };

  function card(s, x, y, w, h) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w, h, fill: { color: "FFFFFF" }, rectRadius: 0.15, shadow: mkShadow(),
    });
  }

  function iconPill(s, iconKey, x, y, size = 0.55, bgCol = C.bgCard) {
    s.addShape(pres.shapes.OVAL, { x, y, w: size, h: size, fill: { color: bgCol } });
    s.addImage({ data: I[iconKey], x: x + 0.08, y: y + 0.08, w: size - 0.16, h: size - 0.16 });
  }

  const F = "SF Pro Display, Calibri, Arial";
  const t = (s, txt, opts) => s.addText(txt, { fontFace: F, ...opts });

  // ══════════════════════════════════════════════
  // 1. COVER
  // ══════════════════════════════════════════════
  let s = dark();
  t(s, "AI Vibe Coding", { x: 0.5, y: 1.0, w: 9, h: 1.2, fontSize: 56, color: "FFFFFF", bold: true, align: "center" });
  t(s, "Từ Zero đến Sản phẩm Thực tế", { x: 0.5, y: 2.3, w: 9, h: 0.7, fontSize: 24, color: "A1A1A6", align: "center" });
  s.addShape(pres.shapes.LINE, { x: 4, y: 3.2, w: 2, h: 0, line: { color: C.blue, width: 3 } });
  t(s, "Dành cho người không biết code", { x: 0.5, y: 3.5, w: 9, h: 0.5, fontSize: 18, color: "86868B", align: "center", italic: true });

  // ══════════════════════════════════════════════
  // 2. VẤN ĐỀ & GIẢI PHÁP
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Tại sao Vibe Coding?", { x: 0.7, y: 0.3, w: 8, h: 0.7, fontSize: 38, color: C.text, bold: true });
  const probs = [
    { icon: "x", title: "Thuê Dev", items: "$3,000-$10,000+\n1-3 tháng chờ\nPhụ thuộc người khác", titleCol: C.red },
    { icon: "x", title: "No-Code", items: "Bị giới hạn template\nKhó tùy chỉnh\n$50-$200/tháng", titleCol: C.orange },
    { icon: "check", title: "Vibe Code", items: "Chỉ $20/tháng\n1-3 ngày có sản phẩm\nBạn kiểm soát 100%", titleCol: C.green },
  ];
  probs.forEach((p, i) => {
    const x = 0.5 + i * 3.15;
    card(s, x, 1.2, 2.9, 3.5);
    iconPill(s, p.icon, x + 1.1, 1.45, 0.65);
    t(s, p.title, { x: x + 0.2, y: 2.3, w: 2.5, h: 0.5, fontSize: 20, color: p.titleCol, bold: true, align: "center" });
    t(s, p.items, { x: x + 0.3, y: 2.9, w: 2.3, h: 1.5, fontSize: 13, color: C.textSec, align: "center" });
  });

  // ══════════════════════════════════════════════
  // 3. AGENDA + THỜI LƯỢNG
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Nội dung khóa học", { x: 0.7, y: 0.3, w: 8, h: 0.7, fontSize: 38, color: C.text, bold: true });
  const mods = [
    { num: "01", title: "Làm quen AI", time: "4h", desc: "AI là gì, Claude Code, Prompting", icon: "robot", col: C.blue },
    { num: "02", title: "Social Media Manager", time: "13h", desc: "Thiết kế, API, Dashboard, Analytics", icon: "chart", col: C.purple },
    { num: "03", title: "Best Practices", time: "5h", desc: "Git, Debug, Deploy", icon: "rocket", col: C.green },
  ];
  mods.forEach((m, i) => {
    const x = 0.5 + i * 3.15;
    card(s, x, 1.2, 2.9, 3);
    t(s, m.num, { x: x + 0.3, y: 1.4, w: 1.2, h: 0.6, fontSize: 32, color: m.col, bold: true });
    iconPill(s, m.icon, x + 2.0, 1.45, 0.5);
    t(s, m.title, { x: x + 0.3, y: 2.1, w: 2.3, h: 0.4, fontSize: 16, color: C.text, bold: true });
    t(s, m.desc, { x: x + 0.3, y: 2.55, w: 2.3, h: 0.6, fontSize: 12, color: C.textSec });
    t(s, m.time, { x: x + 0.3, y: 3.3, w: 2.3, h: 0.3, fontSize: 14, color: m.col, bold: true });
  });
  // Total
  card(s, 0.5, 4.5, 9, 0.7);
  t(s, "Tổng: ~22 giờ   |   6 buổi x 4h (Standard)   |   10 buổi x 2.5h (Part-time)", {
    x: 0.5, y: 4.5, w: 9, h: 0.7, fontSize: 14, color: C.textSec, align: "center", valign: "middle"
  });

  // ══════════════════════════════════════════════
  // 4. MODULE 1 TITLE
  // ══════════════════════════════════════════════
  s = hero();
  s.addImage({ data: I.robotW, x: 4.25, y: 1.0, w: 1.5, h: 1.5 });
  t(s, "MODULE 1", { x: 0.5, y: 2.7, w: 9, h: 0.4, fontSize: 14, color: "C7D2FE", bold: true, align: "center", charSpacing: 8 });
  t(s, "Làm quen với AI", { x: 0.5, y: 3.1, w: 9, h: 0.8, fontSize: 44, color: "FFFFFF", bold: true, align: "center" });
  t(s, "3 bài  •  4 giờ  •  Từ zero đến viết prompt chuyên nghiệp", { x: 1, y: 4.0, w: 8, h: 0.5, fontSize: 16, color: "C7D2FE", align: "center" });

  // ══════════════════════════════════════════════
  // 5. AI LÀ GÌ + VIBE CODING
  // ══════════════════════════════════════════════
  s = light();
  t(s, "AI = Đồng nghiệp biết code", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Flow: Bạn nói → AI làm → Bạn kiểm tra
  const flow = [
    { label: "Bạn nói\ný tưởng", icon: "bulb", bg: "FFF3E0" },
    { label: "AI hiểu\n& viết code", icon: "robot", bg: "E3F2FD" },
    { label: "Bạn kiểm tra\nkết quả", icon: "check", bg: "E8F5E9" },
  ];
  flow.forEach((f, i) => {
    const x = 0.7 + i * 3.2;
    card(s, x, 1.3, 2.7, 2.0);
    s.addShape(pres.shapes.OVAL, { x: x + 0.95, y: 1.5, w: 0.8, h: 0.8, fill: { color: f.bg } });
    s.addImage({ data: I[f.icon], x: x + 1.1, y: 1.65, w: 0.5, h: 0.5 });
    t(s, f.label, { x: x + 0.2, y: 2.4, w: 2.3, h: 0.7, fontSize: 15, color: C.text, align: "center", bold: true });
    if (i < 2) s.addImage({ data: I.arrow, x: x + 2.8, y: 2.1, w: 0.3, h: 0.3 });
  });
  // Comparison bar
  card(s, 0.7, 3.6, 8.6, 1.5);
  s.addTable([
    [
      { text: "", options: { fill: { color: "F5F5F7" }, fontSize: 12 } },
      { text: "Thuê Dev", options: { fill: { color: "F5F5F7" }, color: C.text, bold: true, fontSize: 12 } },
      { text: "No-Code", options: { fill: { color: "F5F5F7" }, color: C.text, bold: true, fontSize: 12 } },
      { text: "Vibe Code", options: { fill: { color: "E3F2FD" }, color: C.blue, bold: true, fontSize: 12 } },
    ],
    [
      { text: "Chi phí", options: { color: C.textSec, fontSize: 12 } },
      { text: "$5,000+", options: { color: C.text, fontSize: 12 } },
      { text: "$1,200/năm", options: { color: C.text, fontSize: 12 } },
      { text: "$240/năm", options: { color: C.green, bold: true, fontSize: 12 } },
    ],
    [
      { text: "Thời gian", options: { color: C.textSec, fontSize: 12 } },
      { text: "1-3 tháng", options: { color: C.text, fontSize: 12 } },
      { text: "1-2 tuần", options: { color: C.text, fontSize: 12 } },
      { text: "1-3 ngày", options: { color: C.green, bold: true, fontSize: 12 } },
    ],
  ], { x: 1.0, y: 3.8, w: 8, colW: [1.5, 2.1, 2.1, 2.3], border: { pt: 0.5, color: C.border } });

  // ══════════════════════════════════════════════
  // 5a. TIẾN HÓA: GOOGLE → CHATBOT → AI AGENT
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Sự tiến hóa của công cụ", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 36, color: C.text, bold: true });
  // 3 columns: Google → Chatbot → AI Agent
  const evo = [
    {
      title: "Google Search", subtitle: "Công cụ tìm kiếm",
      color: C.orange, bg: "FFF3E0", headerBg: "FFF3E0", icon: "search",
      rows: [
        { label: "Tìm thông tin", icon: "check", status: true },
        { label: "Đọc & phân tích", icon: "x", status: false, note: "Bạn tự đọc" },
        { label: "Tổng hợp kiến thức", icon: "x", status: false, note: "Bạn tự tổng hợp" },
        { label: "Hướng dẫn từng bước", icon: "x", status: false },
        { label: "Tự thao tác", icon: "x", status: false },
      ]
    },
    {
      title: "AI Chatbot", subtitle: "ChatGPT, Gemini chat",
      color: C.purple, bg: "F3E5F5", headerBg: "F3E5F5", icon: "robot",
      rows: [
        { label: "Tìm thông tin", icon: "check", status: true },
        { label: "Đọc & phân tích", icon: "check", status: true },
        { label: "Tổng hợp kiến thức", icon: "check", status: true },
        { label: "Hướng dẫn từng bước", icon: "check", status: true },
        { label: "Tự thao tác", icon: "x", status: false, note: "Bạn tự làm" },
      ]
    },
    {
      title: "AI Agent", subtitle: "Claude Code, Cursor",
      color: C.blue, bg: "E3F2FD", headerBg: "E3F2FD", icon: "code",
      rows: [
        { label: "Tìm thông tin", icon: "check", status: true },
        { label: "Đọc & phân tích", icon: "check", status: true },
        { label: "Tổng hợp kiến thức", icon: "check", status: true },
        { label: "Hướng dẫn từng bước", icon: "check", status: true },
        { label: "TỰ THAO TÁC!", icon: "star", status: true, highlight: true },
      ]
    },
  ];
  evo.forEach((col, ci) => {
    const x = 0.25 + ci * 3.25;
    card(s, x, 1.1, 3.0, 4.2);
    // Header
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 1.2, w: 2.7, h: 0.8, fill: { color: col.headerBg }, rectRadius: 0.08 });
    s.addImage({ data: I[col.icon], x: x + 0.35, y: 1.3, w: 0.45, h: 0.45 });
    t(s, col.title, { x: x + 0.85, y: 1.22, w: 1.9, h: 0.35, fontSize: 14, color: col.color, bold: true });
    t(s, col.subtitle, { x: x + 0.85, y: 1.55, w: 1.9, h: 0.3, fontSize: 10, color: C.textLight });
    // Rows
    col.rows.forEach((r, ri) => {
      const ry = 2.2 + ri * 0.6;
      const iconCol = r.status ? (r.highlight ? "E3F2FD" : "E8F5E9") : "FFEBEE";
      iconPill(s, r.icon, x + 0.25, ry, 0.35, iconCol);
      const textCol = r.highlight ? col.color : (r.status ? C.text : C.textLight);
      t(s, r.label, { x: x + 0.7, y: ry, w: 1.5, h: 0.3, fontSize: 11, color: textCol, bold: r.highlight });
      if (r.note) t(s, r.note, { x: x + 0.7, y: ry + 0.25, w: 2, h: 0.2, fontSize: 9, color: C.red, italic: true });
    });
    // Arrow between columns
    if (ci < 2) s.addImage({ data: I.arrow, x: x + 3.05, y: 2.8, w: 0.2, h: 0.2 });
  });

  // ══════════════════════════════════════════════
  // 5b. AI AGENT & DỮ LIỆU HUẤN LUYỆN
  // ══════════════════════════════════════════════
  s = light();
  t(s, "AI Agent & Dữ liệu huấn luyện", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Main concept
  card(s, 0.5, 1.1, 9, 1.5);
  iconPill(s, "robot", 0.8, 1.25, 0.6, "E3F2FD");
  t(s, "AI Agent = AI được huấn luyện bởi dữ liệu thực tế", { x: 1.6, y: 1.2, w: 7.5, h: 0.4, fontSize: 18, color: C.text, bold: true });
  t(s, "Chất lượng kiến thức AI phụ thuộc hoàn toàn vào cách huấn luyện và loại dữ liệu được dùng.", { x: 1.6, y: 1.7, w: 7.5, h: 0.5, fontSize: 14, color: C.textSec });
  // 3 key points
  const trainPts = [
    { icon: "search", title: "Dữ liệu huấn luyện", desc: "AI học từ sách, website, code,\ntài liệu — không phải \"tự nghĩ\"", bg: "E3F2FD", col: C.blue },
    { icon: "bell", title: "Knowledge Cutoff", desc: "Kiến thức có giới hạn thời gian.\nVD: Claude cutoff tháng 5/2025\n→ Không biết tin sau đó", bg: "FFF3E0", col: C.orange },
    { icon: "bulb", title: "Cách bù đắp", desc: "Dùng Search/Browse để cập nhật\nCho AI đọc tài liệu mới nhất\nKết hợp nhiều nguồn thông tin", bg: "E8F5E9", col: C.green },
  ];
  trainPts.forEach((tp, i) => {
    const x = 0.5 + i * 3.15;
    card(s, x, 2.9, 2.9, 2.3);
    s.addShape(pres.shapes.OVAL, { x: x + 1.0, y: 3.05, w: 0.8, h: 0.8, fill: { color: tp.bg } });
    s.addImage({ data: I[tp.icon], x: x + 1.15, y: 3.2, w: 0.5, h: 0.5 });
    t(s, tp.title, { x: x + 0.15, y: 3.9, w: 2.6, h: 0.35, fontSize: 15, color: tp.col, bold: true, align: "center" });
    t(s, tp.desc, { x: x + 0.15, y: 4.3, w: 2.6, h: 0.8, fontSize: 11, color: C.textSec, align: "center" });
  });

  // ══════════════════════════════════════════════
  // 6. 4 AI + MULTI-AI WORKFLOW
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Phối hợp nhiều AI", { x: 0.7, y: 0.3, w: 8, h: 0.7, fontSize: 38, color: C.text, bold: true });
  t(s, "Mỗi AI giỏi một thứ. Kết hợp = kết quả tốt nhất.", { x: 0.7, y: 0.9, w: 8, h: 0.4, fontSize: 16, color: C.textSec, italic: true });
  const ais = [
    { name: "Claude Code", role: "Lập trình viên", icon: "code", col: C.blue, bg: "E3F2FD" },
    { name: "Gemini", role: "Designer", icon: "paint", col: C.orange, bg: "FFF3E0" },
    { name: "Lovable", role: "UI Builder", icon: "layer", col: C.pink, bg: "FCE4EC" },
    { name: "ChatGPT", role: "Nhà nghiên cứu", icon: "search", col: C.teal, bg: "E0F7FA" },
  ];
  ais.forEach((a, i) => {
    const x = 0.35 + i * 2.4;
    card(s, x, 1.5, 2.15, 1.8);
    s.addShape(pres.shapes.OVAL, { x: x + 0.7, y: 1.65, w: 0.7, h: 0.7, fill: { color: a.bg } });
    s.addImage({ data: I[a.icon], x: x + 0.85, y: 1.8, w: 0.4, h: 0.4 });
    t(s, a.name, { x: x + 0.1, y: 2.45, w: 1.95, h: 0.35, fontSize: 14, color: a.col, bold: true, align: "center" });
    t(s, a.role, { x: x + 0.1, y: 2.8, w: 1.95, h: 0.3, fontSize: 12, color: C.textSec, align: "center" });
  });
  // Workflow arrow
  card(s, 0.5, 3.6, 9, 1.5);
  const wf = ["Ý tưởng", "ChatGPT\nNghiên cứu", "Lovable\nThiết kế", "Claude Code\nCode & Deploy", "Sản phẩm!"];
  wf.forEach((w, i) => {
    const x = 0.7 + i * 1.85;
    t(s, w, { x, y: 3.8, w: 1.6, h: 1, fontSize: 12, color: i === 4 ? C.green : C.text, bold: i === 4, align: "center", valign: "middle" });
    if (i < 4) s.addImage({ data: I.arrow, x: x + 1.55, y: 4.15, w: 0.25, h: 0.25 });
  });

  // ══════════════════════════════════════════════
  // 6b. API, MCP & GIAO DIỆN
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Máy nói chuyện với nhau như thế nào?", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 34, color: C.text, bold: true });
  t(s, "3 tầng giao tiếp trong thế giới phần mềm", { x: 0.7, y: 0.9, w: 9, h: 0.35, fontSize: 15, color: C.textSec, italic: true });
  // UI
  card(s, 0.5, 1.5, 2.85, 3.5);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.65, y: 1.6, w: 2.55, h: 0.6, fill: { color: "E8F5E9" }, rectRadius: 0.08 });
  s.addImage({ data: I.layer, x: 0.8, y: 1.65, w: 0.4, h: 0.4 });
  t(s, "Giao diện (UI)", { x: 1.3, y: 1.65, w: 1.8, h: 0.4, fontSize: 15, color: C.green, bold: true, valign: "middle" });
  t(s, "Dành cho NGƯỜI DÙNG", { x: 0.65, y: 2.35, w: 2.55, h: 0.3, fontSize: 12, color: C.text, bold: true, align: "center" });
  t(s, "Nút bấm, biểu đồ, form nhập\nliệu — mọi thứ bạn thấy\nvà tương tác trên màn hình", { x: 0.65, y: 2.7, w: 2.55, h: 1, fontSize: 11, color: C.textSec, align: "center" });
  t(s, "VD: Dashboard, App điện thoại", { x: 0.65, y: 3.8, w: 2.55, h: 0.3, fontSize: 10, color: C.textLight, align: "center", italic: true });
  // API
  card(s, 3.58, 1.5, 2.85, 3.5);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 3.73, y: 1.6, w: 2.55, h: 0.6, fill: { color: "E3F2FD" }, rectRadius: 0.08 });
  s.addImage({ data: I.code, x: 3.88, y: 1.65, w: 0.4, h: 0.4 });
  t(s, "API", { x: 4.38, y: 1.65, w: 1.8, h: 0.4, fontSize: 15, color: C.blue, bold: true, valign: "middle" });
  t(s, "Dành cho MÁY MÓC", { x: 3.73, y: 2.35, w: 2.55, h: 0.3, fontSize: 12, color: C.text, bold: true, align: "center" });
  t(s, "Cách các phần mềm nói\nchuyện với nhau. App gọi\nAPI để lấy data hoặc gửi lệnh", { x: 3.73, y: 2.7, w: 2.55, h: 1, fontSize: 11, color: C.textSec, align: "center" });
  t(s, "VD: App gọi TikHub lấy followers", { x: 3.73, y: 3.8, w: 2.55, h: 0.3, fontSize: 10, color: C.textLight, align: "center", italic: true });
  // MCP
  card(s, 6.65, 1.5, 2.85, 3.5);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.8, y: 1.6, w: 2.55, h: 0.6, fill: { color: "F3E5F5" }, rectRadius: 0.08 });
  s.addImage({ data: I.cog, x: 6.95, y: 1.65, w: 0.4, h: 0.4 });
  t(s, "MCP", { x: 7.45, y: 1.65, w: 1.8, h: 0.4, fontSize: 15, color: C.purple, bold: true, valign: "middle" });
  t(s, "Dành cho AI AGENT", { x: 6.8, y: 2.35, w: 2.55, h: 0.3, fontSize: 12, color: C.text, bold: true, align: "center" });
  t(s, "Chuẩn kết nối để AI tự dùng\ncông cụ: đọc email, gọi API,\ntruy cập database...", { x: 6.8, y: 2.7, w: 2.55, h: 1, fontSize: 11, color: C.textSec, align: "center" });
  t(s, "VD: Claude Code tự gọi Gmail", { x: 6.8, y: 3.8, w: 2.55, h: 0.3, fontSize: 10, color: C.textLight, align: "center", italic: true });
  // Bottom summary
  card(s, 0.5, 5.15, 9, 0.4);
  t(s, "Giao diện = cho người  |  API = máy nói với máy  |  MCP = AI tự dùng công cụ", {
    x: 0.5, y: 5.15, w: 9, h: 0.4, fontSize: 13, color: C.blue, bold: true, align: "center", valign: "middle"
  });

  // ══════════════════════════════════════════════
  // 7. SETUP + CIAO
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Setup & Framework CIAO", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Setup steps
  const steps = [
    { n: "1", t: "Tạo tài khoản claude.ai" },
    { n: "2", t: "Chọn plan Pro ($20/tháng)" },
    { n: "3", t: "Download Claude Desktop" },
    { n: "4", t: "Chat đầu tiên!" },
  ];
  steps.forEach((st, i) => {
    const x = 0.35 + i * 2.4;
    card(s, x, 1.1, 2.15, 0.85);
    s.addShape(pres.shapes.OVAL, { x: x + 0.1, y: 1.2, w: 0.55, h: 0.55, fill: { color: C.blue } });
    t(s, st.n, { x: x + 0.1, y: 1.2, w: 0.55, h: 0.55, fontSize: 18, color: "FFFFFF", bold: true, align: "center", valign: "middle" });
    t(s, st.t, { x: x + 0.75, y: 1.2, w: 1.3, h: 0.55, fontSize: 12, color: C.text, valign: "middle" });
  });
  // CIAO
  const ciao = [
    { l: "C", name: "Context", desc: "Bạn đang làm gì?", ex: '"Tôi xây app quản lý kênh social"', col: C.blue, bg: "E3F2FD" },
    { l: "I", name: "Intent", desc: "Bạn muốn gì?", ex: '"Muốn trang hiển thị followers"', col: C.indigo, bg: "EDE7F6" },
    { l: "A", name: "Action", desc: "AI cần làm gì?", ex: '"Tạo trang với biểu đồ line"', col: C.purple, bg: "F3E5F5" },
    { l: "O", name: "Output", desc: "Kết quả ra sao?", ex: '"Data 7 ngày, hover xem chi tiết"', col: C.green, bg: "E8F5E9" },
  ];
  ciao.forEach((c, i) => {
    const x = 0.35 + i * 2.4;
    card(s, x, 2.3, 2.15, 2.8);
    s.addShape(pres.shapes.OVAL, { x: x + 0.65, y: 2.5, w: 0.8, h: 0.8, fill: { color: c.bg } });
    t(s, c.l, { x: x + 0.65, y: 2.5, w: 0.8, h: 0.8, fontSize: 30, color: c.col, bold: true, align: "center", valign: "middle" });
    t(s, c.name, { x: x + 0.1, y: 3.4, w: 1.95, h: 0.3, fontSize: 16, color: c.col, bold: true, align: "center" });
    t(s, c.desc, { x: x + 0.1, y: 3.7, w: 1.95, h: 0.25, fontSize: 12, color: C.textSec, align: "center" });
    t(s, c.ex, { x: x + 0.1, y: 4.05, w: 1.95, h: 0.6, fontSize: 10, color: C.textLight, align: "center", italic: true });
  });

  // ══════════════════════════════════════════════
  // 8. PROMPT TỐT vs TỆ + THỰC HÀNH
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Prompt tốt vs Prompt tệ", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Bad
  card(s, 0.5, 1.1, 4.3, 1.5);
  iconPill(s, "x", 0.75, 1.25, 0.5, "FFEBEE");
  t(s, "Prompt tệ", { x: 1.4, y: 1.2, w: 2, h: 0.35, fontSize: 14, color: C.red, bold: true });
  t(s, '"Làm cái dashboard"', { x: 1.4, y: 1.6, w: 3, h: 0.4, fontSize: 16, color: C.textSec, italic: true });
  t(s, "→ AI không biết dashboard gì, cho ai", { x: 1.4, y: 2.0, w: 3, h: 0.3, fontSize: 11, color: C.textLight });
  // Good
  card(s, 5.2, 1.1, 4.3, 1.5);
  iconPill(s, "check", 5.45, 1.25, 0.5, "E8F5E9");
  t(s, "Prompt tốt", { x: 6.1, y: 1.2, w: 2, h: 0.35, fontSize: 14, color: C.green, bold: true });
  t(s, '"Dashboard theo dõi 3 kênh TikTok,\nhiển thị followers và views theo tuần"', { x: 6.1, y: 1.55, w: 3.2, h: 0.6, fontSize: 13, color: C.textSec, italic: true });
  t(s, "→ AI biết chính xác cần làm gì", { x: 6.1, y: 2.1, w: 3, h: 0.3, fontSize: 11, color: C.textLight });
  // Practice
  card(s, 0.5, 2.9, 9, 2.3);
  iconPill(s, "play", 0.8, 3.05, 0.5, "E8F5E9");
  t(s, "Thực hành: Tạo Landing Page (dùng CIAO)", { x: 1.5, y: 3.0, w: 6, h: 0.4, fontSize: 16, color: C.text, bold: true });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.8, y: 3.6, w: 8.4, h: 1.3, fill: { color: "F8F9FA" }, rectRadius: 0.1 });
  t(s, '"Tôi muốn tạo landing page cho shop bán phụ kiện thời trang.\nShop tên "Style Hub", bán vòng tay, dây chuyền cho giới trẻ 18-30.\nTạo: Hero + 6 sản phẩm + 3 reviews + footer.\nPhong cách hiện đại, tông đen-vàng sang trọng."', {
    x: 1.0, y: 3.7, w: 8, h: 1.1, fontSize: 13, color: C.textSec, italic: true
  });

  // ══════════════════════════════════════════════
  // 9. MODULE 2 TITLE
  // ══════════════════════════════════════════════
  s = hero();
  s.addImage({ data: I.chartW, x: 4.25, y: 1.0, w: 1.5, h: 1.5 });
  t(s, "MODULE 2", { x: 0.5, y: 2.7, w: 9, h: 0.4, fontSize: 14, color: "C7D2FE", bold: true, align: "center", charSpacing: 8 });
  t(s, "Social Media Manager", { x: 0.5, y: 3.1, w: 9, h: 0.8, fontSize: 44, color: "FFFFFF", bold: true, align: "center" });
  t(s, "8 bài  •  13 giờ  •  Xây sản phẩm thực tế từ A đến Z", { x: 1, y: 4.0, w: 8, h: 0.5, fontSize: 16, color: "C7D2FE", align: "center" });

  // ══════════════════════════════════════════════
  // 10. PRODUCT OWNER + MVP
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Bạn = Sếp.  AI = Team Dev.", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Two roles
  card(s, 0.5, 1.2, 4.3, 1.6);
  iconPill(s, "grad", 0.8, 1.35, 0.6, "E3F2FD");
  t(s, "BẠN quyết định:", { x: 1.6, y: 1.3, w: 3, h: 0.35, fontSize: 16, color: C.blue, bold: true });
  t(s, "Sản phẩm cần gì? Trông như thế nào?\nƯu tiên tính năng nào trước?", { x: 1.6, y: 1.7, w: 3, h: 0.7, fontSize: 13, color: C.textSec });
  card(s, 5.2, 1.2, 4.3, 1.6);
  iconPill(s, "robot", 5.5, 1.35, 0.6, "F3E5F5");
  t(s, "AI thực hiện:", { x: 6.3, y: 1.3, w: 3, h: 0.35, fontSize: 16, color: C.purple, bold: true });
  t(s, "Viết code, thiết kế, kết nối\nLàm theo chỉ đạo của bạn", { x: 6.3, y: 1.7, w: 3, h: 0.7, fontSize: 13, color: C.textSec });
  // MVP
  t(s, "MVP — Làm ít, test nhanh", { x: 0.7, y: 3.1, w: 5, h: 0.4, fontSize: 18, color: C.text, bold: true });
  card(s, 0.5, 3.6, 4.3, 1.6);
  t(s, "Làm trước (MVP)", { x: 0.7, y: 3.7, w: 4, h: 0.3, fontSize: 13, color: C.green, bold: true });
  t(s, [
    { text: "Overview tổng quan", options: { bullet: true, breakLine: true, color: C.text } },
    { text: "Kết nối kênh social", options: { bullet: true, breakLine: true, color: C.text } },
    { text: "Biểu đồ + Top content", options: { bullet: true, color: C.text } },
  ], { x: 0.7, y: 4.05, w: 3.8, h: 1, fontSize: 13 });
  card(s, 5.2, 3.6, 4.3, 1.6);
  t(s, "Làm sau (Nice-to-have)", { x: 5.4, y: 3.7, w: 4, h: 0.3, fontSize: 13, color: C.textLight, bold: true });
  t(s, [
    { text: "Thông báo, báo cáo PDF", options: { bullet: true, breakLine: true, color: C.textLight } },
    { text: "Đặt lịch đăng bài", options: { bullet: true, breakLine: true, color: C.textLight } },
    { text: "Phân tích best posting time", options: { bullet: true, color: C.textLight } },
  ], { x: 5.4, y: 4.05, w: 3.8, h: 1, fontSize: 13 });

  // ══════════════════════════════════════════════
  // 11. MULTI-AI: LOVABLE → CLAUDE CODE
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Xây giao diện: Lovable → Claude Code", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 34, color: C.text, bold: true });
  const buildSteps = [
    { n: "1", title: "Thiết kế trên Lovable", desc: "Mô tả UI → nhận giao diện đẹp, chạy ngay\nChuyên về design, nhanh, nhiều template", col: C.pink, icon: "paint" },
    { n: "2", title: "Mang về Claude Code", desc: 'Export code → "Tích hợp giao diện này\nvào dự án, giữ nguyên style đẹp"', col: C.blue, icon: "code" },
    { n: "3", title: "Iterate & hoàn thiện", desc: "Sửa UI → quay lại Lovable\nSửa logic → Claude Code. Lặp lại.", col: C.green, icon: "rocket" },
  ];
  buildSteps.forEach((bs, i) => {
    const y = 1.2 + i * 1.35;
    card(s, 0.5, y, 9, 1.15);
    s.addShape(pres.shapes.OVAL, { x: 0.75, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: bs.col } });
    t(s, bs.n, { x: 0.75, y: y + 0.25, w: 0.6, h: 0.6, fontSize: 22, color: "FFFFFF", bold: true, align: "center", valign: "middle" });
    s.addImage({ data: I[bs.icon], x: 1.6, y: y + 0.28, w: 0.5, h: 0.5 });
    t(s, bs.title, { x: 2.3, y: y + 0.1, w: 5, h: 0.35, fontSize: 16, color: C.text, bold: true });
    t(s, bs.desc, { x: 2.3, y: y + 0.5, w: 6.5, h: 0.55, fontSize: 12, color: C.textSec });
  });

  // ══════════════════════════════════════════════
  // 12. API + TIKHUB
  // ══════════════════════════════════════════════
  s = light();
  t(s, "API = Waiter giữa App & Data", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Waiter flow
  const apiF = [
    { label: "App của bạn\n(Khách)", bg: "E3F2FD" },
    { label: "API\n(Waiter)", bg: "FFF3E0" },
    { label: "TikTok, YouTube\n(Bếp)", bg: "F3E5F5" },
  ];
  apiF.forEach((a, i) => {
    const x = 0.7 + i * 3.2;
    card(s, x, 1.1, 2.6, 1.3);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.2, y: 1.2, w: 2.2, h: 1, fill: { color: a.bg }, rectRadius: 0.08 });
    t(s, a.label, { x: x + 0.2, y: 1.2, w: 2.2, h: 1, fontSize: 14, color: C.text, align: "center", valign: "middle", bold: true });
    if (i < 2) s.addImage({ data: I.arrow, x: x + 2.75, y: 1.55, w: 0.3, h: 0.3 });
  });
  // TikHub advantage
  card(s, 0.5, 2.7, 4.3, 2.5);
  t(s, "Dịch vụ trung gian (dùng cái này!)", { x: 0.7, y: 2.8, w: 4, h: 0.35, fontSize: 14, color: C.green, bold: true });
  t(s, [
    { text: "1 API key → data mọi platform", options: { bullet: true, breakLine: true, color: C.text } },
    { text: "Không cần OAuth phức tạp", options: { bullet: true, breakLine: true, color: C.text } },
    { text: "Không cần chờ duyệt", options: { bullet: true, breakLine: true, color: C.text } },
    { text: "Dùng được ngay!", options: { bullet: true, color: C.green, bold: true } },
  ], { x: 0.7, y: 3.3, w: 3.8, h: 1.5, fontSize: 13 });
  card(s, 5.2, 2.7, 4.3, 2.5);
  t(s, "Kết nối TikHub — 5 bước", { x: 5.4, y: 2.8, w: 4, h: 0.35, fontSize: 14, color: C.blue, bold: true });
  const tikS = ["Đăng ký tikhub.io", "Lấy API key", "Lưu key vào .env", "Prompt: kết nối TikHub", "Dashboard = data thực!"];
  tikS.forEach((ts, i) => {
    t(s, `${i+1}. ${ts}`, { x: 5.4, y: 3.25 + i * 0.35, w: 3.8, h: 0.3, fontSize: 12, color: i === 4 ? C.green : C.text });
  });

  // ══════════════════════════════════════════════
  // 13. DASHBOARD MOCKUP
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Dashboard với Data thực", { x: 0.7, y: 0.3, w: 9, h: 0.6, fontSize: 38, color: C.text, bold: true });
  // Stat cards
  const stats = [
    { name: "TikTok", val: "125K", pct: "+3.2%", icon: "tiktok", col: C.pink },
    { name: "YouTube", val: "45K", pct: "+1.1%", icon: "youtube", col: C.red },
    { name: "Instagram", val: "89K", pct: "-0.5%", icon: "instagram", col: C.purple },
    { name: "Total", val: "259K", pct: "+2.1%", icon: "chart", col: C.blue },
  ];
  stats.forEach((st, i) => {
    const x = 0.35 + i * 2.4;
    card(s, x, 1.0, 2.15, 1.2);
    s.addImage({ data: I[st.icon], x: x + 0.15, y: 1.1, w: 0.35, h: 0.35 });
    t(s, st.name, { x: x + 0.55, y: 1.1, w: 1, h: 0.25, fontSize: 11, color: C.textSec });
    t(s, st.val, { x: x + 0.15, y: 1.45, w: 1.2, h: 0.45, fontSize: 26, color: C.text, bold: true });
    t(s, st.pct, { x: x + 1.4, y: 1.5, w: 0.6, h: 0.3, fontSize: 11, color: st.pct.includes("-") ? C.red : C.green, bold: true });
  });
  // Chart
  s.addChart(pres.charts.LINE, [
    { name: "TikTok", labels: ["W1","W2","W3","W4"], values: [118,120,122,125] },
    { name: "YouTube", labels: ["W1","W2","W3","W4"], values: [42,43,44,45] },
    { name: "Instagram", labels: ["W1","W2","W3","W4"], values: [90,89.5,89.2,89] },
  ], {
    x: 0.3, y: 2.4, w: 9.4, h: 2.8,
    chartColors: [C.pink, C.red, C.purple],
    chartArea: { fill: { color: "FFFFFF" }, roundedCorners: true },
    catAxisLabelColor: C.textLight, valAxisLabelColor: C.textLight,
    valGridLine: { color: "F0F0F0", size: 0.5 }, catGridLine: { style: "none" },
    lineSmooth: true, lineSize: 2.5,
    showLegend: true, legendPos: "b", legendColor: C.textSec,
  });

  // ══════════════════════════════════════════════
  // 14. ANALYTICS + AUTO
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Analytics & Tự động hóa", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  const features = [
    { icon: "chart", title: "Analytics", desc: "Growth rate, engagement,\nbest posting time", col: C.blue, bg: "E3F2FD" },
    { icon: "robot", title: "AI Insights", desc: "Phân tích data, gợi ý\n3 action items cải thiện", col: C.purple, bg: "F3E5F5" },
    { icon: "cog", title: "Auto-Sync", desc: "Tự động cập nhật\ndata mỗi giờ", col: C.indigo, bg: "EDE7F6" },
    { icon: "bell", title: "Thông báo", desc: "Alert khi followers\ntăng/giảm bất thường", col: C.orange, bg: "FFF3E0" },
    { icon: "calendar", title: "Calendar", desc: "Lịch hiển thị\nbài đã đăng theo ngày", col: C.green, bg: "E8F5E9" },
    { icon: "star", title: "Milestones", desc: "Theo dõi tiến độ\nđạt mục tiêu", col: C.pink, bg: "FCE4EC" },
  ];
  features.forEach((f, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.35 + col * 3.2, y = 1.2 + row * 2.0;
    card(s, x, y, 2.9, 1.7);
    s.addShape(pres.shapes.OVAL, { x: x + 1.05, y: y + 0.15, w: 0.7, h: 0.7, fill: { color: f.bg } });
    s.addImage({ data: I[f.icon], x: x + 1.17, y: y + 0.27, w: 0.45, h: 0.45 });
    t(s, f.title, { x: x + 0.1, y: y + 0.9, w: 2.7, h: 0.3, fontSize: 15, color: f.col, bold: true, align: "center" });
    t(s, f.desc, { x: x + 0.1, y: y + 1.2, w: 2.7, h: 0.5, fontSize: 11, color: C.textSec, align: "center" });
  });

  // ══════════════════════════════════════════════
  // 15. MODULE 3 TITLE
  // ══════════════════════════════════════════════
  s = hero();
  s.addImage({ data: I.rocketW, x: 4.25, y: 1.0, w: 1.5, h: 1.5 });
  t(s, "MODULE 3", { x: 0.5, y: 2.7, w: 9, h: 0.4, fontSize: 14, color: "C7D2FE", bold: true, align: "center", charSpacing: 8 });
  t(s, "Best Practices", { x: 0.5, y: 3.1, w: 9, h: 0.8, fontSize: 44, color: "FFFFFF", bold: true, align: "center" });
  t(s, "3 bài  •  5 giờ  •  Kỹ năng để làm việc hiệu quả lâu dài", { x: 1, y: 4.0, w: 8, h: 0.5, fontSize: 16, color: "C7D2FE", align: "center" });

  // ══════════════════════════════════════════════
  // 16. 1 PROMPT = 1 VIỆC + GIT
  // ══════════════════════════════════════════════
  s = light();
  t(s, "1 Prompt = 1 Việc  +  Git = Save Game", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 32, color: C.text, bold: true });
  // Left: prompt
  card(s, 0.5, 1.1, 4.3, 2.2);
  iconPill(s, "bulb", 0.7, 1.2, 0.5, "FFF3E0");
  t(s, "Chia nhỏ task", { x: 1.4, y: 1.2, w: 3, h: 0.35, fontSize: 16, color: C.text, bold: true });
  t(s, [
    { text: "Sai: \"Tạo dashboard + API + login + deploy\"", options: { breakLine: true, color: C.red, fontSize: 12 } },
    { text: "Đúng:", options: { breakLine: true, color: C.green, fontSize: 12, bold: true } },
    { text: "  P1: Tạo layout → P2: Thêm cards → P3: Biểu đồ", options: { color: C.textSec, fontSize: 12 } },
  ], { x: 0.7, y: 1.7, w: 3.8, h: 1.3 });
  // Right: git
  card(s, 5.2, 1.1, 4.3, 2.2);
  iconPill(s, "save", 5.4, 1.2, 0.5, "E3F2FD");
  t(s, "Git = Save Game", { x: 6.1, y: 1.2, w: 3, h: 0.35, fontSize: 16, color: C.text, bold: true });
  const gitC = [
    { cmd: "Commit", eq: "Save", col: C.green },
    { cmd: "Checkout", eq: "Load", col: C.blue },
    { cmd: "Push", eq: "Upload", col: C.indigo },
  ];
  gitC.forEach((g, i) => {
    t(s, `${g.cmd} = ${g.eq} Game`, { x: 5.5, y: 1.7 + i * 0.4, w: 3.5, h: 0.35, fontSize: 13, color: g.col });
  });
  // CLAUDE.md + Memory
  card(s, 0.5, 3.6, 4.3, 1.7);
  t(s, "CLAUDE.md", { x: 0.7, y: 3.7, w: 3, h: 0.35, fontSize: 16, color: C.blue, bold: true });
  t(s, '"Sổ tay" cho dự án. AI đọc tự động.\nGhi quy tắc: style, API, cấu trúc...', { x: 0.7, y: 4.1, w: 3.8, h: 0.8, fontSize: 12, color: C.textSec });
  card(s, 5.2, 3.6, 4.3, 1.7);
  t(s, "Memory", { x: 5.4, y: 3.7, w: 3, h: 0.35, fontSize: 16, color: C.purple, bold: true });
  t(s, '"Bộ nhớ" cho bạn. AI nhớ cho mọi dự án.\n"Tôi thích dark mode", "Sửa luôn, không hỏi"', { x: 5.4, y: 4.1, w: 3.8, h: 0.8, fontSize: 12, color: C.textSec });

  // ══════════════════════════════════════════════
  // 17. DEBUG + DEPLOY
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Debug & Deploy", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  // Debug flow
  card(s, 0.5, 1.1, 9, 1.6);
  t(s, "Debug Workflow", { x: 0.7, y: 1.15, w: 3, h: 0.35, fontSize: 14, color: C.red, bold: true });
  const dbg = ["Gặp lỗi", "F12 → Console\nCopy lỗi đỏ", "Paste cho AI:\n\"Sửa giúp\"", "AI sửa →\nKiểm tra", "Chạy tốt!"];
  dbg.forEach((d, i) => {
    const x = 0.6 + i * 1.85;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 1.6, h: 0.9, fill: { color: i === 4 ? "E8F5E9" : i === 0 ? "FFEBEE" : "F5F5F7" }, rectRadius: 0.08 });
    t(s, d, { x, y: 1.6, w: 1.6, h: 0.9, fontSize: 10, color: C.text, align: "center", valign: "middle" });
    if (i < 4) s.addImage({ data: I.arrow, x: x + 1.6, y: 1.9, w: 0.2, h: 0.2 });
  });
  // Deploy
  card(s, 0.5, 3.0, 9, 2.3);
  t(s, "Deploy lên Vercel — 3 bước", { x: 0.7, y: 3.1, w: 5, h: 0.35, fontSize: 14, color: C.blue, bold: true });
  const dep = [
    { n: "1", t: "Push code\nlên GitHub", bg: "E3F2FD" },
    { n: "2", t: "Import project\ntrên Vercel", bg: "EDE7F6" },
    { n: "3", t: "Set API key\n(Env Variables)", bg: "E8F5E9" },
  ];
  dep.forEach((d, i) => {
    const x = 0.8 + i * 3;
    s.addShape(pres.shapes.OVAL, { x: x + 0.8, y: 3.55, w: 0.65, h: 0.65, fill: { color: C.blue } });
    t(s, d.n, { x: x + 0.8, y: 3.55, w: 0.65, h: 0.65, fontSize: 22, color: "FFFFFF", bold: true, align: "center", valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.35, w: 2.6, h: 0.8, fill: { color: d.bg }, rectRadius: 0.08 });
    t(s, d.t, { x, y: 4.35, w: 2.6, h: 0.8, fontSize: 13, color: C.text, align: "center", valign: "middle" });
    if (i < 2) s.addImage({ data: I.arrow, x: x + 2.65, y: 3.72, w: 0.25, h: 0.25 });
  });

  // ══════════════════════════════════════════════
  // 18. TỔNG KẾT
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Bạn đã học được gì?", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  const sums = [
    { icon: "robot", text: "Hiểu AI & Vibe Coding", bg: "E3F2FD" },
    { icon: "bulb", text: "Viết prompt (CIAO)", bg: "FFF3E0" },
    { icon: "layer", text: "Phối hợp nhiều AI", bg: "FCE4EC" },
    { icon: "chart", text: "Xây sản phẩm thực tế", bg: "E3F2FD" },
    { icon: "globe", text: "Deploy lên internet", bg: "E8F5E9" },
    { icon: "save", text: "Git, Debug, Best Practices", bg: "EDE7F6" },
  ];
  sums.forEach((sm, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.35 + col * 3.2, y = 1.1 + row * 2;
    card(s, x, y, 2.9, 1.7);
    s.addShape(pres.shapes.OVAL, { x: x + 1.0, y: y + 0.15, w: 0.8, h: 0.8, fill: { color: sm.bg } });
    s.addImage({ data: I[sm.icon], x: x + 1.15, y: y + 0.3, w: 0.5, h: 0.5 });
    t(s, sm.text, { x: x + 0.1, y: y + 1.05, w: 2.7, h: 0.4, fontSize: 15, color: C.text, bold: true, align: "center" });
  });

  // ══════════════════════════════════════════════
  // 19. CASE STUDY
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Case Study: 14 Skills Shopify", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  t(s, "Xây hoàn toàn bằng Vibe Coding. 0 dòng code viết tay.", { x: 0.7, y: 0.9, w: 9, h: 0.4, fontSize: 16, color: C.textSec, italic: true });
  s.addChart(pres.charts.PIE, [{
    name: "Skills", labels: ["Ads", "Content", "Products", "Store", "Video", "Social"],
    values: [18, 15, 15, 12, 22, 18]
  }], {
    x: 0.2, y: 1.5, w: 4.5, h: 3.5,
    showPercent: true, showLegend: true, legendPos: "b", legendColor: C.textSec,
    chartColors: [C.blue, C.pink, C.green, C.indigo, C.orange, C.purple],
    chartArea: { fill: { color: "FFFFFF" }, roundedCorners: true },
    dataLabelColor: C.text,
  });
  card(s, 5.0, 1.5, 4.5, 3.5);
  t(s, [
    { text: "14 automation skills Shopify", options: { bullet: true, breakLine: true, color: C.text, fontSize: 14 } },
    { text: "Video Factory (hàng trăm video/ngày)", options: { bullet: true, breakLine: true, color: C.text, fontSize: 14 } },
    { text: "Social Media Publisher đa kênh", options: { bullet: true, breakLine: true, color: C.text, fontSize: 14 } },
    { text: "Dashboard quản lý tổng hợp", options: { bullet: true, breakLine: true, color: C.text, fontSize: 14 } },
    { text: "Product Image Enhancer (AI)", options: { bullet: true, breakLine: true, color: C.text, fontSize: 14 } },
    { text: "", options: { breakLine: true } },
    { text: "Tất cả bởi 1 người — không background IT", options: { color: C.blue, bold: true, fontSize: 14 } },
  ], { x: 5.3, y: 1.8, w: 3.9, h: 3 });

  // ══════════════════════════════════════════════
  // 20. NEXT PROJECTS
  // ══════════════════════════════════════════════
  s = light();
  t(s, "Dự án tiếp theo?", { x: 0.7, y: 0.3, w: 9, h: 0.7, fontSize: 38, color: C.text, bold: true });
  const next = [
    { title: "Shop Online", desc: "Shopify store\ntự động", icon: "star", col: C.pink, bg: "FCE4EC" },
    { title: "Tool Quản lý", desc: "CRM, Task\nmanager", icon: "cog", col: C.blue, bg: "E3F2FD" },
    { title: "Blog / Portfolio", desc: "Trang cá nhân\nchuyên nghiệp", icon: "globe", col: C.green, bg: "E8F5E9" },
    { title: "SaaS Product", desc: "Xây sản phẩm\nkiếm tiền", icon: "rocket", col: C.purple, bg: "F3E5F5" },
  ];
  next.forEach((n, i) => {
    const x = 0.35 + i * 2.4;
    card(s, x, 1.2, 2.15, 2.5);
    s.addShape(pres.shapes.OVAL, { x: x + 0.65, y: 1.4, w: 0.8, h: 0.8, fill: { color: n.bg } });
    s.addImage({ data: I[n.icon], x: x + 0.8, y: 1.55, w: 0.5, h: 0.5 });
    t(s, n.title, { x: x + 0.1, y: 2.35, w: 1.95, h: 0.35, fontSize: 16, color: n.col, bold: true, align: "center" });
    t(s, n.desc, { x: x + 0.1, y: 2.7, w: 1.95, h: 0.6, fontSize: 12, color: C.textSec, align: "center" });
  });
  t(s, "Bạn đã có kỹ năng. Giờ chỉ cần ý tưởng!", { x: 0.5, y: 4.2, w: 9, h: 0.5, fontSize: 18, color: C.blue, bold: true, align: "center", italic: true });

  // ══════════════════════════════════════════════
  // 21. Q&A
  // ══════════════════════════════════════════════
  s = hero();
  s.addImage({ data: I.checkW, x: 4.25, y: 1.0, w: 1.5, h: 1.5 });
  t(s, "Q & A", { x: 0.5, y: 2.8, w: 9, h: 1, fontSize: 56, color: "FFFFFF", bold: true, align: "center" });
  t(s, "Bạn có câu hỏi nào không?", { x: 0.5, y: 3.8, w: 9, h: 0.5, fontSize: 20, color: "A1A1A6", align: "center" });

  // ══════════════════════════════════════════════
  // 22. THANK YOU
  // ══════════════════════════════════════════════
  s = dark();
  t(s, "Cảm ơn bạn!", { x: 0.5, y: 1.2, w: 9, h: 1, fontSize: 56, color: "FFFFFF", bold: true, align: "center" });
  s.addShape(pres.shapes.LINE, { x: 4, y: 2.4, w: 2, h: 0, line: { color: C.blue, width: 3 } });
  t(s, "Hãy bắt đầu vibe coding ngay hôm nay.", { x: 0.5, y: 2.7, w: 9, h: 0.6, fontSize: 20, color: "86868B", align: "center", italic: true });
  t(s, "AI Vibe Coding — Từ Zero đến Sản phẩm Thực tế", { x: 0.5, y: 4.0, w: 9, h: 0.5, fontSize: 16, color: "636366", align: "center" });

  // Write
  const out = "D:/WORK/Claude Desktop/ai-vibe-coding-course/AI-Vibe-Coding-Course-v2.pptx";
  await pres.writeFile({ fileName: out });
  console.log(`Created: ${out}`);
  console.log(`Total slides: ${pres.slides.length}`);
}

main().catch(console.error);
