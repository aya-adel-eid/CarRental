import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  public readonly authServices = inject(AuthService);
  isLangOpen = signal(false);
  isMobileOpen = signal(false);
  navbar = [
    {
      name: 'Explore',
      url: '/ShowCars',
    },
    {
      name: 'Booking',
      url: '/myOrders',
    },
  ];
}
