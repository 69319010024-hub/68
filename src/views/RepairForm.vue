<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { db, nextId, currentUser } from '../store'
import { today } from '../utils'

const router = useRouter()
const error = ref('')

const form = reactive({
  title: '',
  category: 'ไฟฟ้า',
  priority: 'ปานกลาง',
  location: '',
  detail: '',
})

function save() {
  if (!form.title.trim() || !form.location.trim()) {
    error.value = 'กรุณากรอกหัวข้อและสถานที่'
    return
  }
  db.repairs.push({
    id: nextId(db.repairs),
    ...form,
    status: 'รอดำเนินการ',
    reporterId: currentUser().id,
    technician: '',
    note: '',
    createdAt: today(),
  })
  router.push('/repairs')
}
</script>

<template>
  <h2>แจ้งซ่อมใหม่</h2>
  <div class="card">
    <div v-if="error" class="alert error">{{ error }}</div>

    <label>หัวข้อ</label>
    <input v-model="form.title" placeholder="เช่น เครื่องปรับอากาศไม่เย็น" />

    <div class="row">
      <div>
        <label>ประเภทงาน</label>
        <select v-model="form.category">
          <option>ไฟฟ้า</option>
          <option>ประปา</option>
          <option>เครื่องปรับอากาศ</option>
          <option>คอมพิวเตอร์</option>
          <option>อาคารสถานที่</option>
          <option>อื่น ๆ</option>
        </select>
      </div>
      <div>
        <label>ความเร่งด่วน</label>
        <select v-model="form.priority">
          <option>ต่ำ</option>
          <option>ปานกลาง</option>
          <option>สูง</option>
        </select>
      </div>
    </div>

    <label>สถานที่</label>
    <input v-model="form.location" placeholder="เช่น อาคาร 3 ห้อง 301" />

    <label>รายละเอียด</label>
    <textarea v-model="form.detail" rows="4"></textarea>

    <div class="actions">
      <button class="btn green" @click="save">ส่งเรื่องแจ้งซ่อม</button>
      <router-link class="btn gray" to="/repairs">ยกเลิก</router-link>
    </div>
  </div>
</template>
