export type ErrorCode =
    | 'AUTH_REQUIRED'
    | 'ACCESS_DENIED'
    | 'CSRF_INVALID'

export interface ErrorResponse {
    code: ErrorCode
    message: string
    traceId: string | null
}