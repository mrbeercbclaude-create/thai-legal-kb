# ฐานความรู้กฎหมายไทย — Thai Legal Knowledge Base

เว็บไซต์ static ภาษาไทยฉบับ **ตรวจสอบข้อเท็จจริง** รวมข้อมูล 2 หัวข้อหลัก:

1. **ใบอนุญาตอาหารสัตว์และวัตถุอันตราย** ภายใต้กรมปศุสัตว์ (พ.ร.บ.ควบคุมคุณภาพอาหารสัตว์ พ.ศ. 2558 และ พ.ร.บ.วัตถุอันตราย พ.ศ. 2535)
2. **การจดทะเบียนเครื่องหมายการค้า** (พ.ร.บ.เครื่องหมายการค้า พ.ศ. 2534 แก้ไข 2543/2559)

> สร้างด้วย **HTML + CSS + JavaScript ล้วน — ไม่มี framework, ไม่มี build step** พร้อม deploy บน GitHub Pages

---

## ✨ คุณสมบัติ
- ✅ Responsive (เดสก์ท็อป/แท็บเล็ต/มือถือ) + Sidebar drawer บนมือถือ
- 🌙 Dark Mode (จำค่าใน localStorage + เคารพ `prefers-color-scheme`)
- 🔍 Search ภายในเว็บ (client-side จาก `search-index.json`)
- 🧭 Table of Contents + Scrollspy ไฮไลต์หัวข้อที่กำลังอ่าน
- ▾ FAQ / Accordion (`<details>` รองรับคีย์บอร์ด)
- 🔗 Internal links + Source citations ทุกข้อเท็จจริง
- 🏷️ ป้ายความเชื่อมั่น: ✅ ยืนยันจากตัวบท · 🟡 ควรเช็คล่าสุด · ⚠️ ยังยืนยันไม่ได้
- 🔎 SEO: meta tags, Open Graph, JSON-LD (WebSite/TechArticle/BreadcrumbList/FAQPage/HowTo), `sitemap.xml`, `robots.txt`

## 📁 โครงสร้างไฟล์
```
thai-legal-kb/
├── index.html                          # หน้าแรก / Hub
├── pages/
│   ├── feed-license/index.html         # ใบอนุญาตอาหารสัตว์
│   ├── hazardous-substance/index.html  # วัตถุอันตรายด้านปศุสัตว์
│   └── trademark/index.html            # เครื่องหมายการค้า
├── assets/
│   ├── css/style.css
│   ├── js/main.js · search.js · search-index.json
│   └── images/favicon.svg
├── sitemap.xml · robots.txt · .nojekyll · 404.html
├── research.md · fact-check.md · sources.md · website-plan.md
└── README.md
```

## ▶️ รันบนเครื่อง (Local)
เปิด `index.html` ด้วยเบราว์เซอร์ได้เลย แต่ฟังก์ชัน **Search** ใช้ `fetch()` จึงควรรันผ่าน local server:
```bash
# Python 3
python -m http.server 8000
# แล้วเปิด http://localhost:8000
```

## 🚀 Deploy บน GitHub Pages

### ขั้นตอน
1. **สร้าง repository** บน GitHub (เช่น ชื่อ `thai-legal-kb`)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น repo (ดูคำสั่งด้านล่าง)
3. ไปที่ **Settings → Pages**
4. หัวข้อ *Build and deployment* → *Source* เลือก **Deploy from a branch**
5. เลือก branch `main` + โฟลเดอร์ `/ (root)` แล้วกด **Save**
6. รอ ~1 นาที เว็บจะอยู่ที่ `https://<username>.github.io/thai-legal-kb/`

### คำสั่ง Git
```bash
cd thai-legal-kb
git init
git add .
git commit -m "Thai legal knowledge base: feed/hazardous licenses + trademark"
git branch -M main
git remote add origin https://github.com/<username>/thai-legal-kb.git
git push -u origin main
```

### ⚠️ ก่อน Deploy — แก้ URL ให้ตรงของจริง
แทนที่ `https://example.github.io/thai-legal-kb` ด้วย URL จริงของคุณใน:
- `index.html`, `pages/*/index.html` → แท็ก `<link rel="canonical">`, `og:url`, และ JSON-LD
- `sitemap.xml` และ `robots.txt`

> ค้นหา-แทนที่ทั้งโปรเจกต์: `example.github.io/thai-legal-kb` → `<username>.github.io/thai-legal-kb`

ไฟล์ `.nojekyll` ใส่ไว้แล้วเพื่อให้ GitHub Pages เสิร์ฟไฟล์ static ตรง ๆ (ไม่ผ่าน Jekyll)

## 🧾 ความน่าเชื่อถือของข้อมูล (สำคัญ)
- ข้อมูลอ้างอิงจาก **ตัวบทกฎหมายฉบับเต็ม** และแหล่งราชการ `.go.th` — ดูรายการที่ [`sources.md`](sources.md)
- ผ่านการตรวจสอบและบันทึกประเด็นขัดแย้งที่ [`fact-check.md`](fact-check.md) (เช่น อาหารสัตว์น้ำ = กรมประมง, คัดค้านเครื่องหมาย 60 วัน, เลขมาตราบทลงโทษที่บทความรองคลาดเคลื่อน)
- จุดที่ติดป้าย **⚠️** คือ *ยังไม่สามารถยืนยันได้จากแหล่งข้อมูลทางการ* และ **ไม่ถูกนำเสนอเป็นข้อเท็จจริง**
- งานวิจัยฉบับเต็มอยู่ที่ [`research.md`](research.md)

## ⚖️ ข้อปฏิเสธความรับผิด
เนื้อหานี้จัดทำ **เพื่อการศึกษา ไม่ใช่คำแนะนำทางกฎหมาย** กฎหมาย/อัตราค่าธรรมเนียมอาจเปลี่ยนแปลง โปรดตรวจสอบฉบับล่าสุดกับหน่วยงานราชการ (กรมปศุสัตว์ / กรมทรัพย์สินทางปัญญา) ก่อนดำเนินการจริง

---
จัดทำ: 16 มิถุนายน 2569 (2026) · ภาษาไทย
