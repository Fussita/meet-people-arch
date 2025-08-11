
export interface Chat {
    id: string
    user: string[]
    message: { id: string, senderId: string, content: string }[]
}