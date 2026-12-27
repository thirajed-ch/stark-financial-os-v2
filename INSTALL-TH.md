# วิธีติดตั้ง STARK Redesign Kit (iPhone / GitHub)

1. เปิด Repository `stark-financial-os-v2` บน GitHub
2. กด **Add file → Upload files**
3. แตก ZIP นี้ แล้วอัปโหลด `stark-redesign.css` และ `stark-redesign.js` ไปที่ Root ของ Repository
4. เปิดไฟล์ `index.html` แล้วกด Edit (ดินสอ)
5. ในส่วน `<head>` ให้เพิ่มบรรทัดนี้ **หลัง `</style>` และก่อน `</head>`**

   `<link rel="stylesheet" href="./stark-redesign.css">`

6. เลื่อนไปท้ายไฟล์ ก่อน `</body>` ให้เพิ่มบรรทัดนี้ (หลัง script หลักและหลังการ register service worker ได้)

   `<script src="./stark-redesign.js" defer></script>`

7. กด **Commit changes** เพื่อบันทึก
8. รอ GitHub Pages Deploy แล้วเปิด:

   `https://thirajed-ch.github.io/stark-financial-os-v2/`

9. หากเห็นสีเก่าจาก Cache ให้ปิด Safari tab แล้วเปิดใหม่ หรือ Clear Website Data เฉพาะเมื่อมี Backup JSON ที่ตรวจสอบแล้ว

## สำคัญ
- ห้ามแทนที่ `index.html` ด้วยไฟล์ CSS หรือ JS
- ห้ามลบ `manifest.webmanifest`, `sw.js`, `icon-192.png` หรือข้อมูลสำรอง
- Patch นี้เปลี่ยนเฉพาะการแสดงผล ไม่ได้แก้ Financial Engine
- ตรวจสอบหน้าภาพรวม / รายการ / แผน / สินทรัพย์ / ตั้งค่า หลังติดตั้ง
