import { Routes } from '@angular/router';
import { LoginPageComponent } from './page/login-page/login-page.component';
import { SignupPageComponent } from './page/signup-page/signup-page.component';
import { isAuthenticatedGuard } from './auth/infraestructure/guard/isAuthenticatedClient.guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        canActivate:[],
        component: LoginPageComponent
    },
    {
        path: 'signup',
        canActivate:[],
        component: SignupPageComponent
    },
    {
        path: 'home',
        canActivate:[isAuthenticatedGuard],
        loadChildren: () => import('./page/home/home.routes').then((routes) => routes.HomeRoutes)
    },
]
