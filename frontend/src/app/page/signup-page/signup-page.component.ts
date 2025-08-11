import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { RouterOutlet, Router } from '@angular/router';
import { LoginForm } from '../../common/application/interface/login-form.interface';
import { TokenAuth } from '../../common/application/interface/token.interface';
import { MaterialModule } from '../../common/infraestructure/ng-material/material.module';

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterOutlet
  ],
  templateUrl: './signup-page.component.html',
  styleUrl: './signup-page.component.scss'
})
export class SignupPageComponent {

  @Output()
  public addTokenAuth: EventEmitter<TokenAuth> = new EventEmitter()

  public isError = false
  private http = inject(HttpClient)
  public router: Router = inject(Router)
  error = null
  private fb = inject(FormBuilder)
  public signUpForm: FormGroup<LoginForm> = this.fb.group<LoginForm>({
    email: new FormControl('', { validators: [Validators.required] }),
    password: new FormControl('', { validators: [Validators.required] }),
  })
  
  public goToSignUp() {
    this.router.navigateByUrl('login')
  }

  public sendPostSignUp() {
      
    return this.http.post<any>('http://localhost:3000/auth/sign-up', {
      email: this.signUpForm.value.email,
      password: this.signUpForm.value.password
    }).subscribe({
      next: (res) => {
        if (res) this.router.navigateByUrl('home')
        
      },
      error: (err) => {
        this.isError = true
        this.error = err
      }

    })
  }
}
