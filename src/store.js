// ที่เก็บข้อมูลจำลองของทั้งระบบ (ใช้ localStorage แทนฐานข้อมูล)
import { reactive, watch } from 'vue'

const KEY = '02-repair-request-data-v1'
const SESSION_KEY = '02-repair-request-user'

// ข้อมูลเริ่มต้น
function makeDefault() {
  return {
    users: [
      { id: 1, username: 'admin', password: '1234', name: 'นางสาวสุดา ใจดี', position: 'หัวหน้าฝ่ายบุคลากร', department: 'ฝ่ายบริหารทรัพยากรบุคคล', role: 'admin' },
      { id: 2, username: 'somchai', password: '1234', name: 'นายสมชาย รักเรียน', position: 'ครู', department: 'แผนกเทคโนโลยีสารสนเทศ', role: 'staff' },
      { id: 3, username: 'somying', password: '1234', name: 'นางสมหญิง ตั้งใจ', position: 'ครู', department: 'แผนกการบัญชี', role: 'staff' },
      { id: 4, username: 'wichai', password: '1234', name: 'นายวิชัย มั่นคง', position: 'เจ้าหน้าที่ธุรการ', department: 'งานธุรการ', role: 'staff' },
      { id: 5, username: 'malee', password: '1234', name: 'นางมาลี สุขสันต์', position: 'ครู', department: 'แผนกช่างไฟฟ้า', role: 'staff' },
    ],

    repairs: [
      { id: 1, title: 'เครื่องปรับอากาศไม่เย็น', detail: 'เครื่องปรับอากาศในห้อง 301 เปิดแล้วมีแต่ลม', location: 'อาคาร 3 ห้อง 301', category: 'เครื่องปรับอากาศ', priority: 'สูง', status: 'กำลังซ่อม', reporterId: 2, technician: 'นายช่างประเสริฐ', note: 'สั่งอะไหล่แล้ว', createdAt: '2026-11-20' },
      { id: 2, title: 'หลอดไฟห้องธุรการขาด', detail: 'หลอดไฟด้านหลังห้องขาด 2 ดวง', location: 'อาคาร 1 ห้องธุรการ', category: 'ไฟฟ้า', priority: 'ปานกลาง', status: 'รอดำเนินการ', reporterId: 4, technician: '', note: '', createdAt: '2026-11-24' },
      { id: 3, title: 'เครื่องพิมพ์ติดกระดาษบ่อย', detail: 'เครื่องพิมพ์ชั้น 2 ดึงกระดาษไม่เข้า', location: 'อาคาร 2 ชั้น 2', category: 'คอมพิวเตอร์', priority: 'ต่ำ', status: 'เสร็จสิ้น', reporterId: 3, technician: 'นายสมศักดิ์', note: 'เปลี่ยนลูกยางดึงกระดาษแล้ว', createdAt: '2026-11-10' },
    ],

  }
}

function load() {
  try {
    const text = localStorage.getItem(KEY)
    if (text) return JSON.parse(text)
  } catch (e) {
    // ถ้าอ่านไม่ได้ ให้ใช้ข้อมูลเริ่มต้น
  }
  return makeDefault()
}

export const db = reactive(load())

// บันทึกลง localStorage ทุกครั้งที่ข้อมูลเปลี่ยน
watch(db, () => localStorage.setItem(KEY, JSON.stringify(db)), { deep: true })

// ล้างข้อมูลกลับเป็นค่าเริ่มต้น
export function resetData() {
  const fresh = makeDefault()
  Object.keys(fresh).forEach((k) => {
    db[k] = fresh[k]
  })
}

// รหัสถัดไปของรายการในตาราง
export function nextId(list) {
  return list.length ? Math.max(...list.map((i) => i.id)) + 1 : 1
}

// ผู้ใช้ที่เข้าสู่ระบบอยู่
export const session = reactive({
  userId: Number(localStorage.getItem(SESSION_KEY)) || null,
})

export function currentUser() {
  return db.users.find((u) => u.id === session.userId) || null
}

export function isAdmin() {
  const u = currentUser()
  return !!u && u.role === 'admin'
}

export function login(username, password) {
  const u = db.users.find((x) => x.username === username && x.password === password)
  if (!u) return false
  session.userId = u.id
  localStorage.setItem(SESSION_KEY, String(u.id))
  return true
}

export function logout() {
  session.userId = null
  localStorage.removeItem(SESSION_KEY)
}

export function userName(id) {
  const u = db.users.find((x) => x.id === id)
  return u ? u.name : '-'
}
