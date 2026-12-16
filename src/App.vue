<script setup lang="ts">
import { ref } from 'vue'

const steps = ['Vue', 'Spring Boot', 'MySQL', 'Spring Boot', 'Vue']
const labels = ['요청 전송', '쿼리 실행', 'SELECT 1', 'JSON 응답', '결과 표시']
const pending = ref(false)
const success = ref(false)
const message = ref('버튼을 눌러 MySQL 연결을 확인하세요.')
const body = ref('')
const httpStatus = ref<number>()
const elapsed = ref<number>()

async function checkDatabase() {
  pending.value = true
  success.value = false
  message.value = '데이터베이스 응답을 기다리고 있습니다.'
  body.value = ''
  httpStatus.value = undefined
  elapsed.value = undefined
  const start = performance.now()
  try {
    const response = await fetch('/api/health', {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(35000),
    })
    httpStatus.value = response.status
    if (!response.headers.get('content-type')?.includes('application/json')) {
      message.value = 'API 응답을 확인할 수 없습니다. Spring Boot와 프록시 설정을 확인하세요.'
      return
    }
    const data = await response.json()
    body.value = JSON.stringify(data, null, 2)
    if (response.ok && data?.status === 'UP' && data.result === 1) {
      success.value = true
      message.value = '연결 성공 · MySQL에서 숫자 1을 반환했습니다.'
    } else if (response.status === 503 && data?.status === 'DOWN') {
      message.value = 'DB 연결 실패 · MySQL 실행 상태와 접속 설정을 확인하세요.'
    } else {
      message.value = '예상한 API 응답과 다릅니다. 아래 응답을 확인하세요.'
    }
  } catch {
    message.value = '요청을 완료하지 못했습니다. 서버 상태와 네트워크를 확인하세요.'
  } finally {
    elapsed.value = Math.round(performance.now() - start)
    pending.value = false
  }
}
</script>

<template>
  <main>
    <header><strong>DevLab</strong><span>01 / 연결 실습</span></header>
    <h1>DB 연결 테스트</h1>
    <p>Vue에서 요청을 보내고 Spring Boot를 거쳐 MySQL의 조회 결과를 받아봅니다.</p>
    <section :class="{ success }">
      <ol aria-label="요청과 응답 경로">
        <li v-for="(step, i) in steps" :key="i">
          <b>0{{ i + 1 }}</b>
          <strong>{{ step }}</strong>
          <small>{{ labels[i] }}</small>
        </li>
      </ol>
      <div class="action">
        <code><b>GET</b> /api/health</code>
        <button :disabled="pending" @click="checkDatabase">
          {{ pending ? '요청 중…' : '연결 테스트' }}
        </button>
      </div>
      <p role="status" :class="{ error: elapsed !== undefined && !success }">{{ message }}</p>
      <div class="response">
        <div>
          <span>응답 본문</span>
          <span v-if="httpStatus">HTTP {{ httpStatus }}</span>
          <span v-if="elapsed !== undefined">{{ elapsed }} ms</span>
        </div>
        <pre>{{ body || (pending ? '응답 대기 중…' : '표시할 응답이 없습니다.') }}</pre>
      </div>
    </section>
  </main>
</template>
