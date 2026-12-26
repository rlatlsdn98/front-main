<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Layers } from '@lucide/vue'

const route = useRoute()

const errorMessage = computed(() => {
  switch (route.query.error) {
    case undefined:
      return ''

    case 'access_denied':
      return 'Google 로그인이 취소됐어요.'

    case 'account_suspended':
      return '이 계정은 이용이 정지됐어요. 관리자에게 문의해 주세요.'

    case 'account_unavailable':
      return '계정 정보를 확인할 수 없어요. 잠시 후 다시 시도해 주세요.'

    case 'session_check':
      return '로그인 상태를 확인하지 못했어요.'

    default:
      return '로그인에 실패했어요. 다시 시도해 주세요.'
  }
})
</script>

<template>
  <main class="login">
    <section class="panel" aria-labelledby="title" >

      <div class="logo">
        <Layers aria-hidden="true"/>
        DevLab
      </div>

      <h1 id="title">로그인</h1>

      <p>Google 계정으로 API 실습을 시작하세요.</p>

      <p v-if="errorMessage" role="alert">
        {{errorMessage}}
      </p>

      <RouterLink v-if="route.query.error === 'session_check'" to="/">
        다시 시도
      </RouterLink>

      <a href="/oauth2/authorization/google">
        Google로 로그인
      </a>

    </section>
  </main>
</template>

<style scoped>
.login {
  display: grid;
  place-items: center;
  min-height: 100dvh;
  width: 100%;
  margin: 0;
  padding: 20px;
}

.panel {
  width: min(100%, 400px);
  margin: 0;
  padding: clamp(24px, 6vw, 40px);
  text-align: center;
  background: white;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 12px 40px #3024610d;
}

.logo {
  justify-content: center;
  margin-bottom: 28px;
}

p {
  margin-top: 10px;
  color: #535c71;
  word-break: keep-all;
}

[role="alert"] {
  padding: 12px;
  background: #fff1f2;
  color: #a51c36;
  border-radius: 8px;
}

a {
  display: block;
  margin-top: 24px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #747775;
  font-weight: 600;
}

a:hover {
  background: #f7f8fc;
}

a:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}
</style>
