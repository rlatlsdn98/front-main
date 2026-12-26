<script setup lang="ts">

import { computed } from "vue";
import { useAuthStore } from "@/stores/auth.ts";

const auth = useAuthStore()

const error = computed(() =>
    auth.session.status === 'forbidden'
    ? auth.session.error : null
)

</script>

<template>

  <main>
    <h1>403</h1>

    <p>{{ error?.message || '접근 권한이 없습니다.' }}</p>

    <p v-if="error?.traceId" class="trace-id">
      요청 ID {{ error.traceId }}
    </p>

    <RouterLink to="/login">
      로그인 화면으로
    </RouterLink>
  </main>

</template>

<style scoped>

.trace-id {
  margin: 12px 0;
  color: #64748b;
  font-size: 12px;
  overflow-wrap: anywhere;
}

</style>