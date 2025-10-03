import { Component, computed, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-admin-dahsboard-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-dahsboard-layout.component.html',
})
export class AdminDahsboardLayoutComponent {
  authService = inject(AuthService);

  user = computed(() => this.authService.user())
 }
