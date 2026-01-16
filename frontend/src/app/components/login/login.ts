import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class LoginComponent {
    isLogin = true;
    credentials = { username: '', password: '' };
    error = '';
    messageType = 'error'; // 'error' or 'success'

    constructor(private authService: AuthService, private router: Router) { }

    onSubmit(): void {
        this.error = '';
        this.messageType = 'error';

        if (this.isLogin) {
            this.authService.login(this.credentials).subscribe({
                next: () => {
                    this.router.navigate(['/']);
                },
                error: (err) => {
                    console.error('Login error:', err);
                    this.error = 'Invalid username or password';
                }
            });
        } else {
            this.authService.register(this.credentials).subscribe({
                next: () => {
                    this.isLogin = true;
                    this.messageType = 'success';
                    this.error = 'Registration successful! Please login.';
                },
                error: (err) => {
                    console.error('Registration error:', err);
                    this.error = err.error?.message || 'Registration failed. Username may be taken.';
                }
            });
        }
    }

    toggleMode(): void {
        this.isLogin = !this.isLogin;
        this.error = '';
    }
}
