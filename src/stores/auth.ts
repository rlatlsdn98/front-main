import {getCsrf, getMe, postLogout} from "@/api/auth.ts";
import {defineStore} from "pinia";
import {ref} from "vue";
import { getApiError } from "@/api/error.ts";

type Session = Awaited<ReturnType<typeof getMe>>
    | {status: 'checking'}
    | {status: 'error'}

export const useAuthStore = defineStore('auth', () => {
    const session = ref<Session>({status:'checking'})

    const loggingOut = ref(false)
    const logoutError = ref('')
    const logoutTraceId = ref<string | null>(null)

    async function restoreSession() {
        session.value = {status: 'checking'}

        try {
            session.value = await getMe()
        } catch {
            session.value = {status: 'error'}
        }
    }

    async function logout() {
        if (loggingOut.value) return false

        loggingOut.value = true
        logoutError.value = ''
        logoutTraceId.value = null

        try {
            await postLogout()

            session.value = {
                status: 'anonymous',
                error: null
            }

            await getCsrf().catch(() => {
                console.warn('새 CSRF 토큰 조회 실패')
            })

            return true
        } catch (error) {
            const apiError = getApiError(error)

            logoutTraceId.value = apiError?.body?.traceId ?? null

            if (apiError?.status === 403){
                logoutError.value =
                    apiError.body?.code === 'CSRF_INVALID'
                        ? '보안 토큰을 확인할 수 없어요. 다시 로그아웃해 주세요.'
                        : '로그아웃 요청이 거부됐어요.'
            } else {
                logoutError.value = '로그아웃을 확인하지 못했어요. 다시 시도해 주세요.'
            }

            return false

        } finally {
            loggingOut.value = false
        }
    }

    return {
        session,
        restoreSession,
        loggingOut,
        logoutError,
        logoutTraceId,
        logout
    }

})
