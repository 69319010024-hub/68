// ฟังก์ชันช่วยเหลือที่ใช้ร่วมกันทุกหน้า

const monthNames = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
]

// แปลง "2026-11-26" เป็น "26 พฤศจิกายน 2569"
export function thaiDate(text) {
  if (!text) return '-'
  const [y, m, d] = text.split('-').map(Number)
  return d + ' ' + monthNames[m - 1] + ' ' + (y + 543)
}

// วันที่วันนี้ในรูปแบบ "2026-11-26"
export function today() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return d.getFullYear() + '-' + m + '-' + day
}

// นับจำนวนวันทำการ (ไม่นับเสาร์-อาทิตย์) ระหว่างวันเริ่มต้นและวันสิ้นสุด
export function countWorkDays(start, end) {
  if (!start || !end) return 0
  const a = new Date(start)
  const b = new Date(end)
  if (b < a) return 0
  let count = 0
  const cur = new Date(a)
  while (cur <= b) {
    const w = cur.getDay()
    if (w !== 0 && w !== 6) count++
    cur.setDate(cur.getDate() + 1)
  }
  return count
}

// แปลงคะแนนร้อยละเป็นผลการประเมิน
export function gradeOf(percent) {
  if (percent >= 90) return 'ดีเยี่ยม'
  if (percent >= 80) return 'ดีมาก'
  if (percent >= 70) return 'ดี'
  if (percent >= 60) return 'พอใช้'
  return 'ควรปรับปรุง'
}

// เวลา "09:00" เป็นจำนวนนาที เพื่อใช้เปรียบเทียบ
export function toMinutes(t) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}
