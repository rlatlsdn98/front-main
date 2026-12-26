export interface AuthMeResponse {
    displayName: string | null
    email: string
    role: 'USER' | 'ADMIN'
}

export interface CsrfResponse {
    headerName: string
    token: string
}