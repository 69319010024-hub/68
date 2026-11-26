<script setup>
import { useRoute, useRouter } from 'vue-router'
import { currentUser, isAdmin, logout, resetData } from './store'

const route = useRoute()
const router = useRouter()

function doLogout() {
  logout()
  router.push('/login')
}

function doReset() {
  if (confirm('ต้องการล้างข้อมูลทั้งหมดและกลับไปใช้ข้อมูลตัวอย่างหรือไม่')) {
    resetData()
  }
}
</script>

<template>
  <router-view v-if="route.meta.public" />

  <div v-else class="layout">
    <aside class="sidebar">
      <h1>ระบบแจ้งซ่อม</h1>
      <p class="sub">ต้นแบบสำหรับซ้อมแข่งขัน</p>
      <router-link to="/repairs">รายการแจ้งซ่อม</router-link>
      <router-link to="/repairs/new">แจ้งซ่อมใหม่</router-link>
    </aside>

    <div class="main">
      <div class="topbar">
        <div>
          <strong>{{ currentUser()?.name }}</strong>
          <span class="muted"> ({{ currentUser()?.position }}) </span>
          <span class="badge blue">{{ isAdmin() ? 'ผู้ดูแลระบบ' : 'บุคลากร' }}</span>
        </div>
        <div>
          <button class="btn gray small" @click="doReset">ล้างข้อมูลตัวอย่าง</button>
          <button class="btn small" style="margin-left: 8px" @click="doLogout">ออกจากระบบ</button>
        </div>
      </div>
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>
