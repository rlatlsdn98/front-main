import {createRouter, createWebHistory} from "vue-router";
import {useAuthStore} from "@/stores/auth.ts";

import DashboardView from "@/views/DashboardView.vue";
import LoginView from "@/views/LoginView.vue";
import AccessDeniedView from "@/views/AccessDeniedView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),

    routes: [
        {
            path: '/',
            name: 'dashboard',
            component: DashboardView,
            meta: {
                requiresAuth: true,
            }
        },
        {
            path: '/login',
            name: 'login',
            component: LoginView,
        },
        {
            path: '/access-denied',
            name: 'access-denied',
            component: AccessDeniedView,
        }
    ],
})

router.beforeEach(async (to) => {
    if (!to.meta.requiresAuth) return true

    const auth = useAuthStore()

    await auth.restoreSession()

    switch (auth.session.status) {
        case 'authenticated':
            return true

        case 'anonymous':
            return {
                name: 'login',
                replace: true,
            }

        case 'forbidden':
            return {
                name: 'access-denied',
                replace: true,
            }

        default:
            return {
                name: 'login',
                query: { error: 'session_check' },
                replace: true,
            }
    }
})

export  default router