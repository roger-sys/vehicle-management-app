import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './main-layout.html',
    styleUrl: './main-layout.css'
})
export class MainLayoutComponent {
    constructor(private authService: AuthService) { }

    menuItems = [
        { label: 'Dashboard', icon: '📊', route: '/' },
        { label: 'Vehicles', icon: '🚗', route: '/vehicles' },
        { label: 'Service Records', icon: '🔧', route: '/services' },
        { label: 'Insurance', icon: '🛡️', route: '/insurance' }
    ];

    logout() {
        this.authService.logout();
    }
}
