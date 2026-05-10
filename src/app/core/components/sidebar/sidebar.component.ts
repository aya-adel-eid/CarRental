import { Component, inject, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  isOpenChange = output<boolean>();
  public readonly authService = inject(AuthService);
  navItems: any[] = [
    {
      label: 'Users',
      route: '/userPage',
      icon: 'fa-solid fa-users-gear',
    },
    {
      label: 'Cars',
      route: '/manageCars',
      icon: 'fa-solid fa-car-tunnel',
    },
    {
      label: 'Orders',
      route: '/Orders',
      icon: 'fa-solid fa-border-all',
    },
  ];
  isOpen = signal(false);
  openDropdowns = signal<Set<string>>(new Set());

  open() {
    this.isOpen.set(true);
  }
  close() {
    this.isOpen.set(false);
    this.isOpenChange.emit(false);
  }
  toggle() {
    this.isOpen.update((v) => !v);
    this.isOpenChange.emit(this.isOpen());
  }

  toggleDropdown(label: string) {
    this.openDropdowns.update((set) => {
      const next = new Set(set);
      next.has(label) ? next.delete(label) : next.add(label);
      return next;
    });
  }

  isDropdownOpen(label: string): boolean {
    return this.openDropdowns().has(label);
  }
}
