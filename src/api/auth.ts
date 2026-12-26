import apiClient from "@/api/client.ts";
import type {AuthMeResponse, CsrfResponse} from "@/types/auth.ts";
import { getApiError } from "@/api/error.ts";

export async function getMe() {
    try {
        const { data } = await apiClient.get<AuthMeResponse>(
            '/auth/me'
        )
        return {
            status: 'authenticated',
            user: data
        } as const
    } catch (error) {
        const apiError = getApiError(error)

        if (apiError?.status === 401) {
            return {
                status: 'anonymous',
                error: apiError.body
            } as const
        }

        if (apiError?.status === 403) {
            return {
                status: 'forbidden',
                error: apiError.body
            } as const
        }

        throw error
    }
}

export async function getCsrf(): Promise<CsrfResponse> {
    const response = await apiClient.get<CsrfResponse>('/auth/csrf')
    return response.data
}

export async function postLogout() {
    const {headerName, token} = await getCsrf()

    await apiClient.post('/auth/logout', null, {
        headers: {
            [headerName]: token
        },
        validateStatus: status => status === 204 || status === 401,
    })
}