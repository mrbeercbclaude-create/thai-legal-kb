# website-plan.md — แผนการสร้างเว็บไซต์

> **เป้าหมาย:** Static Website ภาษาไทย พร้อม deploy บน GitHub Pages — ฐานความรู้ใบอนุญาตอาหารสัตว์/วัตถุอันตราย (กรมปศุสัตว์) และเครื่องหมายการค้า
> **ข้อจำกัดตามโจทย์:** HTML + CSS + JavaScript ล้วน · **ห้ามใช้ Framework** · ทำงานแบบเปิดไฟล์ตรง ๆ ได้ (ไม่ต้อง build)

---

## 1. เทคโนโลยีและหลักการ
- **Vanilla HTML5 + CSS3 + JavaScript (ES6)** — ไม่มี dependency, ไม่มี build step
- ทุก path เป็น **relative** เพื่อให้รันบน GitHub Pages subpath (`/repo-name/`) ได้
- **โหลดเร็ว:** ไม่มีรูปหนัก, ใช้ system font + Google Fonts (Sarabun) แบบ optional, CSS/JS แยกไฟล์เพื่อ cache
- **Progressive enhancement:** เนื้อหาอ่านได้แม้ JS ปิด (search/accordion เป็นส่วนเสริม)

## 2. โครงสร้างไฟล์ (ครบตามโจทย์)
```
thai-legal-kb/
├── index.html                      # หน้าแรก (Hub + ภาพรวม + ค้นหา)
├── pages/
│   ├── feed-license/index.html     # ใบอนุญาตอาหารสัตว์ (กรมปศุสัตว์)
│   ├── hazardous-substance/index.html  # วัตถุอันตรายด้านปศุสัตว์
│   └── trademark/index.html        # เครื่องหมายการค้า
├── assets/
│   ├── css/style.css               # ดีไซน์ระบบ + dark mode + responsive ทั้งหมด
│   ├── js/main.js                  # theme toggle, mobile nav, TOC, accordion, scrollspy
│   ├── js/search.js                # client-side search (โหลด search-index.json)
│   ├── js/search-index.json        # ดัชนีค้นหา (หัวข้อ + คำค้น + ลิงก์)
│   └── images/                     # โลโก้/ไอคอน SVG (เบา)
├── sitemap.xml                     # SEO sitemap
├── robots.txt                      # อนุญาต index + ชี้ sitemap
├── 404.html                        # หน้าไม่พบ (GitHub Pages)
├── .nojekyll                       # ปิด Jekyll บน GitHub Pages
├── sources.md  · fact-check.md · research.md   # เอกสารวิจัย/อ้างอิง
└── README.md                       # คู่มือ + วิธี deploy
```

## 3. ดีไซน์ระบบ (Design System)
- **โทนสี (Light):** พื้น `#f7f8fa`, การ์ด `#ffffff`, ข้อความ `#1a2b3c`, แบรนด์เขียวราชการ `#1f7a5a` (เกษตร) + น้ำเงิน `#1d4e89` (พาณิชย์), accent ทอง `#c79a3a`
- **โทนสี (Dark):** พื้น `#0f1620`, การ์ด `#18222e`, ข้อความ `#e6edf3`, แบรนด์ปรับสว่างขึ้น
- **ตัวอักษร:** `'Sarabun', 'Noto Sans Thai', system-ui` — อ่านภาษาไทยสบายตา, base 17px, line-height 1.75
- **ป้ายสถานะความเชื่อมั่น:** ✅ เขียว / 🟡 เหลือง / ⚠️ แดง (badge) — ผูกกับ fact-check
- **Spacing/Radius:** ใช้ CSS variables (`--space`, `--radius`) ทั้งระบบ, การ์ดมุมมน 14px, เงานุ่ม

## 4. คอมโพเนนต์ (ครบตามโจทย์)
| คอมโพเนนต์ | การทำงาน | ไฟล์ |
|---|---|---|
| **Responsive layout** | CSS Grid/Flex + breakpoints 1024/768/480px; sidebar ยุบเป็น drawer บนมือถือ | style.css |
| **Dark Mode** | ปุ่มสลับ, จำค่าใน `localStorage`, เคารพ `prefers-color-scheme` | main.js |
| **Search** | ค้นแบบ client-side จาก `search-index.json` (ชื่อหัวข้อ + คำพ้อง), แสดงผลแบบ dropdown, ลิงก์ลึกถึง section | search.js |
| **Sidebar Navigation** | เมนูหมวดหลัก + ลิงก์ภายในหน้า, ไฮไลต์หน้าปัจจุบัน | ทุกหน้า + main.js |
| **Table of Contents (TOC)** | สร้างอัตโนมัติจาก `<h2>/<h3>` + **scrollspy** ไฮไลต์หัวข้อที่กำลังอ่าน | main.js |
| **FAQ / Accordion** | คลิกเปิด-ปิด, ใช้ `<details>`/ARIA, รองรับคีย์บอร์ด | main.js + HTML |
| **Internal Links** | ลิงก์ข้ามหน้า/ข้าม section (anchor) + ปุ่ม "หัวข้อที่เกี่ยวข้อง" | ทุกหน้า |
| **Source Citations** | ทุกข้อเท็จจริงมีเชิงอรรถ/บล็อกอ้างอิงลิงก์ไป .go.th + badge ความเชื่อมั่น | ทุกหน้า |
| **Back-to-top** | ปุ่มลอยกลับขึ้นบน | main.js |

## 5. SEO + Structured Data + Accessibility
- **Meta tags ทุกหน้า:** `title`, `description`, `keywords`, `canonical`, **Open Graph** (og:title/description/type/url), `twitter:card`, `robots`
- **`lang="th"`** + charset UTF-8 + viewport
- **Structured Data (JSON-LD):**
  - หน้าแรก: `WebSite` + `SearchAction` + `Organization`
  - หน้าหลักแต่ละหน้า: `Article`/`TechArticle` + `BreadcrumbList`
  - หน้า FAQ: `FAQPage` (ดึงคำถาม-คำตอบจริง)
  - `HowTo` สำหรับขั้นตอนการยื่นคำขอ (เครื่องหมายการค้า/ใบอนุญาต)
- **sitemap.xml** ลิสต์ 4 หน้า + `robots.txt` ชี้ sitemap
- **A11y:** ปุ่มมี `aria-label`, accordion มี `aria-expanded`, โครงสร้าง heading เป็นลำดับ, contrast ผ่าน WCAG AA, skip-to-content link, focus ring ชัด

## 6. เนื้อหารายหน้า (Page Outline)

### 6.1 `index.html` — หน้าแรก / Hub
- Hero: ชื่อฐานความรู้ + คำโปรย + ช่องค้นหาเด่น + disclaimer สั้น
- การ์ด 3 หมวด (อาหารสัตว์ / วัตถุอันตราย / เครื่องหมายการค้า) → ลิงก์ไปหน้าหลัก
- "ภาพรวมอย่างย่อ" (quick facts): อายุใบอนุญาต, ค่าธรรมเนียมเด่น, ระยะเวลา
- กล่อง "วิธีใช้ + ความน่าเชื่อถือของข้อมูล" (อธิบาย badge ✅🟡⚠️)
- ส่วน "ประเด็น Fact-Check สำคัญ" (สรุป FC-01..FC-07 แบบการ์ด)
- Footer: แหล่งอ้างอิงหลัก + disclaimer + อัปเดตล่าสุด

### 6.2 `pages/feed-license/` — ใบอนุญาตอาหารสัตว์ (กรมปศุสัตว์)
หัวข้อ (มี TOC + scrollspy): 1) ความหมาย/ขอบเขต · 2) ฐานกฎหมาย · 3) หน่วยงาน (กล่องเตือนสัตว์บก/สัตว์น้ำ) · 4) ประเภทใบอนุญาต+กิจการที่ต้องขอ · 5) คุณสมบัติผู้ยื่น (ม.20) · 6) เอกสาร/แบบฟอร์ม/ช่องทาง · 7) การขึ้นทะเบียน+เลขทะเบียน · 8) การส่งออก · 9) **ค่าธรรมเนียม** (ตาราง: อัตราขั้นสูง vs เก็บจริง) · 10) อายุใบอนุญาต+ต่ออายุ (ม.24-25) · 11) **บทลงโทษ** (ตาราง ม.71-101) · 12) FAQ (accordion) · 13) แหล่งอ้างอิง

### 6.3 `pages/hazardous-substance/` — วัตถุอันตรายด้านปศุสัตว์
หัวข้อ: 1) ความหมาย+4 ชนิด (ตาราง) · 2) ฐานกฎหมาย+บัญชีรายชื่อ · 3) หน่วยงาน (DLD/อย./วิชาการเกษตร/ประมง) · 4) สารที่ DLD กำกับ (ประเภท + ⚠️ ป้ายยืนยันรายตัวไม่ได้) · 5) แบบฟอร์ม วอ. · 6) การแจ้ง/ขึ้นทะเบียน/ใบอนุญาต ตามชนิด 1-4 · 7) ค่าธรรมเนียม+อายุ+ต่ออายุ (พรฎ.2564) · 8) ตัวอย่างเทียบเคียง (กรมวิชาการเกษตร — ป้ายกำกับ) · 9) บทลงโทษกรอบ พ.ร.บ.วัตถุอันตราย · 10) FAQ · 11) แหล่งอ้างอิง

### 6.4 `pages/trademark/` — เครื่องหมายการค้า
หัวข้อ: 1) ฐานกฎหมาย (2534/2543/2559) · 2) 4 ประเภทเครื่องหมาย · 3) ลักษณะ ม.6/7/8 · 4) Nice Classification 45 จำพวก · 5) ตรวจค้นก่อนยื่น · 6) ขั้นตอน+ระยะเวลา (timeline 7 ขั้น) · 7) ประกาศโฆษณา+**คัดค้าน 60 วัน** · 8) เอกสาร+ช่องทาง (online/ตนเอง/ไปรษณีย์) · 9) **ค่าธรรมเนียม** (ตาราง DIP) · 10) ต่ออายุ (10 ปี/3 เดือน/6 เดือน+20%) · 11) โอน+อนุญาตใช้สิทธิ · 12) เพิกถอน · 13) **บทลงโทษ** (ม.108-110) · 14) ข้อผิดพลาด/สาเหตุถูกปฏิเสธ · 15) FAQ · 16) แหล่งอ้างอิง

## 7. โครงหน้า (Layout) ร่วมทุกหน้า
```
┌───────────────────────────────────────────┐
│ Header: โลโก้ · เมนู · [ค้นหา] · [🌙/☀️]      │
├──────────┬────────────────────────────────┤
│ Sidebar  │  Breadcrumb                     │
│ (หมวด+   │  H1 + badge ความเชื่อมั่น        │
│  TOC/    │  เนื้อหา (section ละ <h2>)        │
│  scroll  │  ตาราง/accordion/กล่องเตือน      │
│  spy)    │  บล็อกอ้างอิง (.go.th)           │
├──────────┴────────────────────────────────┤
│ Footer: disclaimer · แหล่งอ้างอิง · อัปเดต   │
└───────────────────────────────────────────┘  + ปุ่ม back-to-top
```

## 8. JavaScript Architecture
- `main.js` (IIFE/modules): `initTheme()`, `initMobileNav()`, `buildTOC()` + `scrollSpy()`, `initAccordion()`, `initBackToTop()`
- `search.js`: `fetch('search-index.json')` → กรองด้วยคำค้น (normalize ภาษาไทย/อังกฤษ) → render dropdown ผลลัพธ์ → ลิงก์ลึก
- ไม่มี global pollution, ใช้ `defer` โหลดสคริปต์, จัดการ error อย่างนุ่มนวล (search ใช้ไม่ได้ก็ไม่พังหน้า)

## 9. เกณฑ์ "เสร็จสมบูรณ์" (Definition of Done)
- [ ] 4 หน้า HTML + CSS + JS ครบ, เปิดไฟล์ตรง ๆ ก็ใช้งานได้
- [ ] Dark mode, Search, Sidebar, TOC+scrollspy, Accordion/FAQ, Back-to-top ทำงานจริง
- [ ] ทุกข้อเท็จจริงมี citation + badge ความเชื่อมั่น, จุด ⚠️ ไม่ถูกนำเสนอเป็นข้อเท็จจริง
- [ ] SEO meta + JSON-LD + sitemap.xml + robots.txt + .nojekyll ครบ
- [ ] Responsive ทดสอบ 3 ขนาด, A11y ผ่านเบื้องต้น
- [ ] README + คู่มือ deploy GitHub Pages
