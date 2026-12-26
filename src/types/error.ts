export type ErrorCode =
    | 'AUTH_REQUIRED'
    | 'AUTH_UNAVAILABLE'
    | 'ACCESS_DENIED'
    | 'CSRF_INVALID'

export interface ErrorResponse {
    code: ErrorCode
    message: string
    traceId: string | null
}