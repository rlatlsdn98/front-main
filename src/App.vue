<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Layers, LayoutDashboard, Blocks, History, Settings2,
  KeyRound, Bell, Search, ChevronRight, ChevronDown, ArrowUpRight, CalendarDays,
  Activity, Timer, CircleCheck, ArrowDownRight, PanelLeft, BookOpen, ChevronsUpDown,
  Menu, X, ArrowRight, FlaskConical,
} from '@lucide/vue'
import ServiceIcon from './components/ServiceIcon.vue'

const menuOpen = ref(false)
const query = ref('')
const services = [
  { name: 'Nexon', desc: '메이플스토리 캐릭터와 장비 정보 조회', auth: 'API Key', type: '게임' },
  { name: 'Kakao Maps', desc: '키워드로 장소 검색 및 지도에 위치 표시', auth: 'JavaScript SDK', type: '지도' },
  { name: 'Google Calendar', desc: '내 캘린더의 일정 조회와 등록', auth: 'OAuth 2.0', type: '생산성' },
  { name: 'Toss Payments', desc: '테스트 결제 승인 및 취소 처리', auth: 'API Key', type: '결제' },
  { name: 'Discord', desc: '채널에 이벤트 알림 메시지 전송', auth: 'Webhook', type: '메시지' },
  { name: 'YouTube', desc: '동영상 검색 및 채널 정보 조회', auth: 'API Key', type: '미디어' },
]
const filtered = computed(() => services.filter(s =>
  Object.values(s).join(' ').toLowerCase().includes(query.value.trim().toLowerCase())
))
const metrics = [
  { label: '총 API 호출', icon: Activity, value: '12,840', unit: '건', delta: '12.8%', color: '#7354eb',
    path: 'M0 42 10 39 18 41 26 29 34 34 43 32 52 20 61 27 71 25 78 31 87 17 96 22 105 15 113 17 124 5' },
  { label: '성공률', icon: CircleCheck, value: '99.2', unit: '%', delta: '0.4%p', color: '#0fad88',
    path: 'M0 36 9 38 16 28 24 31 32 20 40 23 48 26 55 17 63 21 72 15 80 22 88 14 98 16 107 9 115 14 124 8' },
  { label: '평균 응답 시간', icon: Timer, value: '186', unit: 'ms', delta: '8.3%', color: '#ed9141',
    path: 'M0 10 9 15 17 12 26 24 35 16 43 20 51 31 58 28 66 33 76 21 86 27 94 26 103 37 113 33 124 41' },
]
const logs = [
  ['Nexon', 'GET', '/maplestory/v1/character/basic', '200', '124 ms', '방금 전'],
  ['Google Calendar', 'GET', '/calendar/v3/calendars/primary/events', '200', '208 ms', '3분 전'],
  ['Toss Payments', 'POST', '/v1/payments/confirm', '400', '315 ms', '8분 전'],
  ['Discord', 'POST', '/api/webhooks', '204', '92 ms', '12분 전'],
] as const
</script>

<template>
  <div v-if="menuOpen" class="shade" @click="menuOpen = false"></div>
  <aside :class="{ open: menuOpen }">
    <div class="logo"><Layers />DevLab<button class="mobile" @click="menuOpen = false" aria-label="닫기"><X /></button></div>
    <nav @click="menuOpen = false">
      <h3>워크스페이스</h3>
      <a href="#home" class="current"><LayoutDashboard />대시보드</a>
      <a href="#catalog"><Blocks />API 카탈로그</a>
      <a href="#logs"><History />호출 기록</a>
      <h3>즐겨찾기</h3>
      <span v-for="s in services.slice(0,3)" :key="s.name"><ServiceIcon :service="s.name" />{{ s.name }}</span>
      <h3>관리</h3>
      <span><KeyRound />API 키 관리</span>
      <span><Settings2 />설정</span>
    </nav>
    <div class="bottom"><BookOpen />개발 가이드<ArrowUpRight /></div>
    <div class="profile"><b>SK</b><div>개인 워크스페이스<small>Local</small></div><ChevronsUpDown /></div>
  </aside>
  <div class="page" id="home">
    <header>
      <button class="mobile" aria-label="메뉴" @click="menuOpen = true"><Menu /></button>
      <div class="crumb"><PanelLeft /><i></i>워크스페이스<ChevronRight /><strong>대시보드</strong></div>
      <span class="sample"><FlaskConical />샘플 데이터</span><i></i><Bell />
    </header>
    <main>
      <div class="row title"><h1>대시보드</h1><span class="date"><CalendarDays />최근 7일<ChevronDown /></span></div>
      <div class="grid">
        <article v-for="(m, idx) in metrics" :key="m.label" :style="{ '--color': m.color }">
          <div class="label"><component :is="m.icon" />{{ m.label }}</div>
          <div class="value">{{ m.value }}<small>{{ m.unit }}</small></div>
          <div class="change"><b><component :is="idx === 2 ? ArrowDownRight : ArrowUpRight" />{{ m.delta }}</b>지난 7일 대비</div>
          <svg class="chart" viewBox="0 0 128 60" aria-hidden="true">
            <defs><linearGradient :id="'fill'+idx" x1="0" x2="0" y1="0" y2="1">
              <stop stop-color="currentColor" stop-opacity=".23"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
            </linearGradient></defs>
            <path :d="m.path+' V60 H0 Z'" :fill="'url(#fill'+idx+')'"/>
            <path :d="m.path" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" fill="none"/>
            <circle cx="124" :cy="[5,8,41][idx]" r="3.4" fill="currentColor"/>
          </svg>
        </article>
      </div>
      <section id="catalog">
        <div class="row"><h2>API 카탈로그 <em>{{ filtered.length }}</em></h2>
          <label><Search /><input v-model="query" type="search" placeholder="API 검색" aria-label="API 검색"></label>
        </div>
        <div class="grid">
          <article v-for="s in filtered" :key="s.name" class="card">
            <div class="service"><ServiceIcon :service="s.name" /><strong>{{ s.name }}</strong><ArrowUpRight /></div>
            <p>{{ s.desc }}</p><div class="tags"><span>{{ s.type }}</span><span>{{ s.auth }}</span></div>
          </article>
        </div>
        <p v-if="!filtered.length">일치하는 API가 없습니다.</p>
      </section>
      <section id="logs">
        <div class="row"><h2>최근 호출 기록</h2><span class="all">전체 보기 <ArrowRight /></span></div>
        <div class="table"><table>
          <thead><tr><th>서비스</th><th>요청</th><th>상태</th><th>응답 시간</th><th>호출 시점</th></tr></thead>
          <tbody><tr v-for="[name, method, url, status, time, when] in logs" :key="url">
            <td><div><ServiceIcon :service="name" />{{ name }}</div></td>
            <td><code :class="{ post: method==='POST' }">{{ method }}</code>{{ url }}</td>
            <td><span :class="{ fail: status === '400' }">{{ status }}</span></td><td>{{ time }}</td><td>{{ when }}</td>
          </tr></tbody>
        </table></div>
      </section>
    </main>
  </div>
</template>
