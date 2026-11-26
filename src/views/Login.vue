<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../store'

const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')

function submit() {
  if (!username.value || !password.value) {
    error.value = 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน'
    return
  }
  if (login(username.value, password.value)) {
    router.push('/')
  } else {
    error.value = 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'
  }
}
</script>

<template>
  <div class="login-wrap">
    <div class="card login-box">
      <h2>เข้าสู่ระบบ</h2>
      <p class="muted">ระบบแจ้งซ่อม (ต้นแบบซ้อมแข่งขัน)</p>
      <div v-if="error" class="alert error">{{ error }}</div>
      <form @submit.prevent="submit">
        <label>ชื่อผู้ใช้</label>
        <input v-model="username" autocomplete="username" />
        <label>รหัสผ่าน</label>
        <input v-model="password" type="password" autocomplete="current-password" />
        <div class="actions">
          <button class="btn" type="submit">เข้าสู่ระบบ</button>
        </div>
      </form>
      <div class="demo">
        บัญชีทดลอง (รหัสผ่านทุกบัญชี คือ 1234)<br />
        ผู้ดูแลระบบ: admin<br />
        บุคลากร: somchai, somying, wichai, malee
      </div>
    </div>
  </div>
</template>
