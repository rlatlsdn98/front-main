<script setup lang="ts">
defineProps<{ service: string }>()
</script>

<template>
  <svg viewBox="0 0 48 48" aria-hidden="true" class="service-icon">
    <g v-if="service === 'Nexon'">
      <path fill="#006fc4" d="M3 14 29 4 46 12 19 24Z"/>
      <path fill="#003864" d="M3 14 19 24 19 44 3 34Z"/>
      <path fill="#95cd27" d="M19 24 46 12 46 32 19 44Z"/>
      <path fill="#02a7db" d="M3 14 29 4 22 15Z"/>
    </g>
    <g v-else-if="service === 'Kakao Maps'">
      <rect width="48" height="48" rx="13" fill="#fee500"/>
      <path fill="#2586f6" d="M24 6a14 14 0 0 0-14 14q0 8 14 23 14-15 14-23A14 14 0 0 0 24 6"/>
      <circle cx="24" cy="20" r="6" fill="white"/>
    </g>
    <g v-else-if="service === 'Google Calendar'">
      <path fill="#4285f4" d="M7 3H35V13H13V35H3V7Q3 3 7 3"/>
      <path fill="#1967d2" d="M35 3H41Q45 3 45 7V13H35"/>
      <path fill="#fbbc04" d="M35 13H45V35H35"/>
      <path fill="#ea4335" d="M35 35H45L35 45"/>
      <path fill="#34a853" d="M13 35H35V45H13"/>
      <path fill="#188038" d="M3 35H13V45H7Q3 45 3 41"/>
      <text x="24" y="30" text-anchor="middle" fill="#4285f4" font-size="17" font-weight="600">31</text>
    </g>
    <g v-else-if="service === 'Toss Payments'">
      <path d="M1 30Q4 21 19 16T47 13Q44 22 27 28T1 30" fill="#1666e7"/>
      <circle cx="24" cy="24" r="15" fill="#3182f6"/>
      <path d="M1 30Q23 28 47 13Q45 25 21 31Q5 35 1 30" fill="#1964dd"/>
    </g>
    <g v-else-if="service === 'Discord'">
      <rect width="48" height="48" rx="13" fill="#5865f2"/>
      <path fill="white" d="M13 14Q17 12 20 12L21 15H27L28 12Q32 12 35 14Q41 23 40 32L32 36 30 33 33 31Q24 35 15 31L18 33 16 36 8 32Q7 23 13 14"/>
      <ellipse v-for="x in [18,30]" :key="x" :cx="x" cy="25" rx="3" ry="3.6" fill="#5865f2"/>
    </g>
    <g v-else>
      <rect x="1" y="8" width="46" height="32" rx="9" fill="#ff0033"/>
      <path d="M20 17 33 24 20 31Z" fill="white"/>
    </g>
  </svg>
</template>
