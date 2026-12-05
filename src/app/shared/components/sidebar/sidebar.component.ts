
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MenuItem } from '../../models/dashboard.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  @Input() menuItems: MenuItem[] = [];

  @Input() activeMenu = 'Dashboard';

  @Input() mobileOpen = false;

  @Output() menuSelected = new EventEmitter<string>();

  @Output() closeSidebar = new EventEmitter<void>();

  selectMenu(name: string): void {
    this.menuSelected.emit(name);
    this.closeSidebar.emit();
  }
}
