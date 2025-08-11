import { Component, inject } from '@angular/core';
import { User } from '../../../common/application/model/user.interface';
import { Chat } from '../../../common/application/model/chat.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DataUserSingleton } from '../../../auth/infraestructure/data-singleton/data-user-singleton';
import { receiveChatMessage, sendChatMessage } from '../../../common/infraestructure/websocket/websocket-service';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {

  private http = inject(HttpClient)
  listUser: User[] = []
  listChat: Chat[] = []
  syncro: DataChat[] = []
  dialogShowed = false
  actualChat: DataChat = {
    id: 'alelimo',
    userId:  'eleven',
    nameUser: 'Hannah Owo',
    image: ['https://aestheticwallpapers.io/wallpaper/698423.jpg'],
    message: [
      { id: 'al', senderId: 'eleven', content: 'mas gei homoesxual' },
      { id: 'el', senderId: 'ten', content: 'sapo teton' }
    ]  
  }
  
  private fb = inject(FormBuilder)
  
  public input: FormGroup<{text: FormControl<string | null>}> = this.fb.group<{text: FormControl<string | null>}>({
    text: new FormControl('', { validators: [Validators.required] }),
  })

  private singleton = DataUserSingleton.getInstance()
  myId = this.singleton.Data.id
  
  ngOnInit(): void {
    this.sendGetManyChats()
    this.receiveSocketResponse()
  }

  onEnterInput() {
    const id = this.singleton.Data.id
    const user = [this.actualChat.userId, id]
    const text = this.input.value.text
    sendChatMessage(
      user,
      id,
      (text) ? text: '',
      this.actualChat.id
    )
  }

  showDialog() {
    this.dialogShowed = !this.dialogShowed
  }

  syncData() {
    for ( let u of this.listUser ) {
      for ( let c of this.listChat ) {
        if ( c.user.includes(u.id) )
          this.syncro.push( { id: c.id, userId: u.id, nameUser: u.name, image: u.image, message: c.message } )
        }
    }
  }

  public setActual( id: string ) {
    this.actualChat = this.syncro.filter( e => e.userId === id )[0]
    if (!this.dialogShowed) this.dialogShowed = true
    console.log(this.actualChat)
  }

  receiveSocketResponse() {
    receiveChatMessage().subscribe({
      next:(value)=>{
        const msg = {
          id: 'idexa',
          content: value.content,
          senderId: value.senderId
        }
        this.actualChat.message.push(msg)
        /*this.syncro.forEach( e => {
          if ( e.id === value.chatId ) e.message.push(msg)
        } )*/
      },
      error:(error: Error) => { }
    })
  }

  public sendGetManyChats() {
    const data = this.singleton.Data
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + data.token
    })
    
    this.http.get<any>('http://localhost:3000/like/getmanymatches?page=0&perPage=10', { headers }).subscribe( (res) => {
      if (res) {
        this.listUser = res
        if ( this.listChat.length > 0 ) this.syncData()
   
      }
    })

    this.http.get<any>('http://localhost:3000/chat/getmanychats?page=0&perPage=10', { headers }).subscribe( (res) => {
      if (res) {
        this.listChat = res
        if ( this.listUser.length > 0 ) this.syncData()
      }
    })
  }

}

interface DataChat {
  id: string,
  userId:  string,
  nameUser: string,
  image: string[],
  message: { id: string, senderId: string, content: string }[]
}