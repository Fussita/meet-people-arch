import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { DataUserSingleton } from '../data-singleton/data-user-singleton';

export const isAuthenticatedGuard: CanActivateFn = (route, state) => {
  
  const user = DataUserSingleton.getInstance()
  const router = inject(Router)

  if ( user.Data.token === '' ) {
    router.navigateByUrl('login')
    return false
  } else return true 

}
