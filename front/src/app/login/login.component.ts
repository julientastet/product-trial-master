import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ButtonModule } from "primeng/button";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ButtonModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  error: string | null = null;
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = null;
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: ok => {
        this.loading = false;
        if (ok) {
          this.router.navigate(['/']);
        } else {
          this.error = 'Identifiants invalides';
        }
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.error || 'Erreur de connexion';
      }
    });
  }
}
