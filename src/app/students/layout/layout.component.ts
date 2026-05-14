import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/features/auth/login/auth.service';


@Component({
  selector: 'app-layout',
 templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
 
  constructor(private auth: AuthService, private router: Router) {}
  logout() {
  this.auth.logout().subscribe({
    next: () => {
      this.auth.clearToken();
      this.router.navigate(['/login']);
    },
    error: () => {
      
      this.auth.clearToken();
      this.router.navigate(['/login']);
    }
  });
}
} 



