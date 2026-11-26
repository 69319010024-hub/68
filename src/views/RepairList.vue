<script setup>
import { ref, computed } from 'vue'
import { db, currentUser, isAdmin, userName } from '../store'
import { thaiDate } from '../utils'

const me = currentUser()
const statusFilter = ref('')
const keyword = ref('')
const statuses = ['รอดำเนินการ', 'กำลังซ่อม', 'เสร็จสิ้น', 'ยกเลิก']

const rows = computed(() =>
  db.repairs
    .filter((r) => {
      if (!isAdmin() && r.reporterId !== me.id) return false
      if (statusFilter.value && r.status !== statusFilter.value) return false
      if (keyword.value && !r.title.includes(keyword.value)) return false
      return true
    })
    .slice()
    .reverse()
)

function badgeClass(status) {
  if (status === 'เสร็จสิ้น') return 'green'
  if (status === 'กำลังซ่อม') return 'blue'
  if (status === 'ยกเลิก') return 'red'
  return 'yellow'
}

// หน้าต่างย่อยสำหรับผู้ดูแลระบบเพื่ออัปเดตสถานะ
const editing = ref(null)

function openEdit(r) {
  editing.value = { ...r }
}

function saveEdit() {
  const target = db.repairs.find((r) => r.id === editing.value.id)
  target.status = editing.value.status
  target.technician = editing.value.technician
  target.note = editing.value.note
  editing.value = null
}

// ผู้แจ้งยกเลิกเรื่องของตนเองได้ ถ้ายังไม่เริ่มซ่อม
function cancelRepair(r) {
  if (confirm('ต้องการยกเลิกเรื่องแจ้งซ่อมนี้หรือไม่')) {
    r.status = 'ยกเลิก'
  }
}
</script>

<template>
  <h2>รายการแจ้งซ่อม</h2>

  <div class="toolbar">
    <select v-model="statusFilter">
      <option value="">ทุกสถานะ</option>
      <option v-for="s in statuses" :key="s" :value="s">{{ s }}</option>
    </select>
    <input v-model="keyword" placeholder="ค้นหาหัวข้อ" />
    <div class="spacer"></div>
    <router-link class="btn" to="/repairs/new">แจ้งซ่อมใหม่</router-link>
  </div>

  <div class="card">
    <table>
      <thead>
        <tr>
          <th>วันที่แจ้ง</th><th>เรื่อง</th><th>สถานที่</th><th>เร่งด่วน</th>
          <th v-if="isAdmin()">ผู้แจ้ง</th><th>สถานะ</th><th>ช่างผู้รับผิดชอบ</th><th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.id">
          <td>{{ thaiDate(r.createdAt) }}</td>
          <td>
            {{ r.title }}
            <div class="muted">{{ r.category }}</div>
          </td>
          <td>{{ r.location }}</td>
          <td>{{ r.priority }}</td>
          <td v-if="isAdmin()">{{ userName(r.reporterId) }}</td>
          <td>
            <span class="badge" :class="badgeClass(r.status)">{{ r.status }}</span>
            <div v-if="r.note" class="muted">{{ r.note }}</div>
          </td>
          <td>{{ r.technician || '-' }}</td>
          <td>
            <button v-if="isAdmin()" class="btn small" @click="openEdit(r)">จัดการ</button>
            <button v-else-if="r.status === 'รอดำเนินการ'" class="btn red small" @click="cancelRepair(r)">ยกเลิก</button>
          </td>
        </tr>
        <tr v-if="!rows.length"><td colspan="8" class="empty">ไม่พบรายการแจ้งซ่อม</td></tr>
      </tbody>
    </table>
  </div>

  <div v-if="editing" class="modal-bg">
    <div class="modal">
      <h3>จัดการงานซ่อม: {{ editing.title }}</h3>
      <label>สถานะ</label>
      <select v-model="editing.status">
        <option v-for="s in statuses" :key="s" :value="s">{{ s }}</option>
      </select>
      <label>ช่างผู้รับผิดชอบ</label>
      <input v-model="editing.technician" />
      <label>บันทึกผลการดำเนินงาน</label>
      <textarea v-model="editing.note" rows="3"></textarea>
      <div class="actions">
        <button class="btn green" @click="saveEdit">บันทึก</button>
        <button class="btn gray" @click="editing = null">ปิด</button>
      </div>
    </div>
  </div>
</template>
