import { inject } from '@angular/core';
import {UrlSegment,CanMatchFn,Router,Route,} from '@angular/router';
import { AuthService } from '@auth/services/auth.service';
import { firstValueFrom } from 'rxjs';

export const NotAuthenticatedGuard: CanMatchFn = async (
  route: Route,
  state: UrlSegment[]
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAutheticated = await firstValueFrom(authService.checkStatus());
  if(isAutheticated){
    router.navigateByUrl('/');
    return false;
  }
  return true;
};
