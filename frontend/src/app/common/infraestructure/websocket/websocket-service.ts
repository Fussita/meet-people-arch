import { Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';

let socket: Socket

export const initializeSocket = (userId: string) => {
	if (socket) socket.disconnect()
	socket = io('http://localhost:3001', { auth: { userId: userId }, })
}

export const getSocket = () => {
	if (!socket) throw new Error("Socket not initialized")
	return socket
}

export const disconnectSocket = () => {
	if (socket) {
		socket.disconnect()
		socket = socket.close() 
	}
}

export const receiveMatchNotification = (): Observable<any> => {
    const observable = new Observable( 
        observer => {
            socket.on('match-notification', (e) => {
                console.log('socket on')
                observer.next(e)
            })  
        }
    )
    return observable
}

export const receiveChatMessage = (): Observable<any> => {
    const observable = new Observable( 
        observer => {
            socket.on('receive-chat-message', (e) => {
                console.log('socket on')
                observer.next(e)
            })  
        }
    )
    return observable
}

export const sendChatMessage = ( 
    user: string[], 
    senderId: string, 
    content: string,
    chatId: string
): void=> {
    socket.emit('send-chat-message', {
        content: content,
        senderId: senderId,
        user: user,
        chatId: chatId
    })
}

/*
export class WebSocketService {
    private webSocket: Socket
    
    constructor() {
        this.webSocket = io('http://localhost:3001')
    }
 
    connectSocket(message: string) {
        this.webSocket.emit('set-connection', message)
    }

    receive(): Observable<any> {
        const observable = new Observable( 
            observer => {
                this.webSocket.on('match-notification', (e) => {
                    console.log('socket on')
                    observer.next(e)
                })  
                //observer.next('Hola')
                //observer.complete()
                //observer.error('Algo mal')
            }
        )
        return observable
    }
    disconnectSocket() {
        this.webSocket.disconnect()
    }
}*/