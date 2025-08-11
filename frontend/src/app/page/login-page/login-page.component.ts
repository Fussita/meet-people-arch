import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LoginForm } from '../../common/application/interface/login-form.interface';
import { TokenAuth } from '../../common/application/interface/token.interface';
import { MaterialModule } from '../../common/infraestructure/ng-material/material.module';
import { Router, RouterOutlet } from '@angular/router';
import { DataUserSingleton } from '../../auth/infraestructure/data-singleton/data-user-singleton';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterOutlet
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {

  @Output()
  public addTokenAuth: EventEmitter<TokenAuth> = new EventEmitter()

  private authData: TokenAuth = { email: '', token: '', id: '' }
  private fb = inject(FormBuilder)
  private http = inject(HttpClient)
  public router: Router = inject(Router)

  public isError = false

  public loginForm: FormGroup<LoginForm> = this.fb.group<LoginForm>({
    email: new FormControl('gojo@gmail.com', { validators: [Validators.required] }),
    password: new FormControl('12345678', { validators: [Validators.required] }),
  })

  public emitToken() {
    this.addTokenAuth.emit( this.authData )
  }
  
  public goToSignUp() {
    this.router.navigateByUrl('signup')
  }


  public sendPostLogin() {  
    return this.http.post<any>('http://localhost:3000/auth/sign-in', {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    }).subscribe({
      next: (res) => {
        if (res) {
          const user = DataUserSingleton.getInstance()
          
          user.setData({
            id: res.id,
            token: res.token,
          })    
          //this.emitToken()      
          this.router.navigateByUrl('home')
        }
      },
      error: (e) => {
        this.isError = true
        this.error = e.message
      }
    })

  }

  error = null

}
