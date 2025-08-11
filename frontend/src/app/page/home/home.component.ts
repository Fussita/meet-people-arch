import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { DataUserSingleton } from '../../auth/infraestructure/data-singleton/data-user-singleton';
import { initializeSocket, disconnectSocket, receiveMatchNotification } from '../../common/infraestructure/websocket/websocket-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterOutlet
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  public router: Router = inject(Router)

  ngOnInit(): void {
    initializeSocket( this.singleton.Data.id )
    this.receiveSocketResponse()
  }

  private singleton = DataUserSingleton.getInstance()

  public goMatches() {
    this.router.navigateByUrl('/home/matches')    
  }

  public goPeople() {
    this.router.navigateByUrl('/home/people')    
  }

  public goChat() {
    this.router.navigateByUrl('/home/chat')    
  }

  public goLogOut() {
    const user = DataUserSingleton.getInstance()
    user.deleteData()
    disconnectSocket()
    this.router.navigateByUrl('login')
  }

  receiveSocketResponse() {
    receiveMatchNotification().subscribe({
      next:(value)=>{
        const image = value.image[0]
        Swal.fire({
          html: `
            <h2>U got a MATCH!</h2>
            <h2>Do u want to chat?</h2>
            <img src="${image}"
              style="width: 400; height: 400px; aspect-ratio: 1/1; object-fit: scale-down; "  
            />
            <h2>"${ value.name }"</h2>
          `,
          showCancelButton: true,
          confirmButtonText: 'Yes, go there!',
          cancelButtonText: 'Cancel'
        }).then((result) => {
          if (result.value) {
          } else if (result.dismiss === Swal.DismissReason.cancel) {}
        })    
      },
      error:(error: Error) => { }
    })
  }

  ngOnDestroy(): void {
    disconnectSocket()
  }  

}
