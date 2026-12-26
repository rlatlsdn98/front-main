<script setup lang="ts">
import { Layers, LogIn, LogOut } from '@lucide/vue'
import {useAuthStore} from "@/stores/auth.ts";
import {useRouter} from "vue-router";

const auth = useAuthStore()
const router = useRouter()

async function handleLogout() {
  if (await auth.logout()) {
    await router.replace('/login')
  }
}
</script>

<template>
  <header>
    <div class="logo">
      <Layers aria-hidden="true" />
      DevLab
    </div>

    <span v-if="auth.session.status === 'checking'">
      로그인 확인 중....
    </span>

    <div v-else-if="auth.session.status === 'authenticated'" class="profile">
      <span class="avatar" aria-hidden="true">
        {{ Array.from(auth.session.user.displayName?.trim() || auth.session.user.email)[0]?.toUpperCase() }}
      </span>

      <div class="identity">
        <div class="name-row">
          <strong>{{ auth.session.user.displayName?.trim() || '사용자' }}</strong>
          <span class="role">{{ auth.session.user.role === 'ADMIN' ? '관리자' : '일반 회원' }}</span>
        </div>
        <span class="email">{{ auth.session.user.email }}</span>
      </div>

      <button
        type="button"
        class="logout-button"
        :disabled="auth.loggingOut"
        @click="handleLogout"
      >
        <LogOut :size="15" aria-hidden="true" />
        {{ auth.loggingOut ? '로그아웃 중…' : '로그아웃' }}
      </button>

      <span v-if="auth.logoutError" role="alert" class="logout-error">
        {{ auth.logoutError }}

        <small v-if="auth.logoutTraceId">
          요청 ID {{ auth.logoutTraceId }}
        </small>
      </span>
    </div>

    <span v-else-if="auth.loggingOut">
      로그아웃 중...
    </span>

    <RouterLink
        v-else-if="auth.session.status === 'anonymous'"
        to="/login"
        class="login-button"
    >
      <LogIn aria-hidden="true" />
      로그인
    </RouterLink>

    <span v-else-if="auth.session.status === 'forbidden'">
      접근 권한이 없습니다.
    </span>

    <button v-else class="login-button" @click="auth.restoreSession()">
      세션 확인 실패 · 다시 시도
    </button>
  </header>

  <main>
    <h1>대시보드</h1>
    <p>아직 연결된 API가 없습니다.</p>
  </main>
</template>

<style scoped>
header {
  gap: 12px;
  flex-wrap: wrap;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 68px;
  padding: 12px clamp(20px, 5vw, 80px);
  background: white;
  border-bottom: 1px solid var(--line);
}

main {
  padding: 40px clamp(20px, 5vw, 80px);
}

p {
  margin-top: 12px;
  color: #535c71;
}

.login-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 16px;
  background: var(--accent);
  color: white;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.2s;
}

.login-button:hover {
  background: #5738c4;
}

.login-button:active {
  background: #482bb0;
}

.login-button:focus-visible {
  outline: 3px solid #b9a9ff;
  outline-offset: 3px;
}

.login-button .lucide {
  width: 16px;
  height: 16px;
}

.profile {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px 12px;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.avatar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #efebff;
  color: #5635c6;
  font-size: 17px;
  font-weight: 700;
}

.identity {
  max-width: 30ch;
}

.name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
}

.role {
  padding: 2px 7px;
  border-radius: 6px;
  background: #f3f0ff;
  color: #5635c6;
  font-size: 11px;
  font-weight: 600;
}

.email {
  color: #60697e;
  font-size: 13px;
}

.logout-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 12px;
  margin-left: 8px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: white;
  color: #444d63;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.logout-button:hover:not(:disabled) {
  border-color: #c9bcff;
  background: #f8f6ff;
  color: #5635c6;
}

.logout-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.logout-button:disabled {
  cursor: wait;
  opacity: 0.65;
}

@media (max-width: 640px) {
  .profile {
    width: 100%;
    column-gap: 8px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
  }

  .logout-button {
    margin-left: 0;
    padding: 11px 9px;
  }
}

button.login-button {
  border: 0;
  cursor: pointer;
}

.logout-error {
  grid-column: 1 / -1;
  color: #dc2626;
  font-size: 13px;
}

.logout-error small {
  display: block;
  margin-top: 4px;
  color: #64748b;
  font-size: 11px;
  overflow-wrap: anywhere;
}
</style>
