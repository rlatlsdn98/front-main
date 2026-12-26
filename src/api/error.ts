import axios from "axios";
import type {ErrorResponse} from "@/types/error.ts";

function isErrorResponse(data: unknown): data is ErrorResponse {
    if (!data || typeof data !== 'object') return false

    return 'code' in data
        && (data.code === 'AUTH_REQUIRED'
            || data.code === 'AUTH_UNAVAILABLE'
            || data.code === 'ACCESS_DENIED'
            || data.code === 'CSRF_INVALID')
        && 'message' in data
        && typeof data.message === 'string'
        && 'traceId' in data
        && (typeof data.traceId === 'string' || data.traceId === null)
}

export function getApiError(error: unknown) {
    if (!axios.isAxiosError<unknown>(error) || !error.response) {
        return null
    }

    const { status, data } = error.response

    return {
        status,
        body: isErrorResponse(data) ? data : null
    }
}