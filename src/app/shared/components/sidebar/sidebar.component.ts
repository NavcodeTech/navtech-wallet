
import { Component, input, output } from '@angular/core';
import { MenuItem } from '../../models/dashboard.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  readonly menuItems = input<MenuItem[]>([]);

  readonly activeMenu = input('Dashboard');

  readonly mobileOpen = input(false);

  readonly menuSelected = output<string>();

  readonly closeSidebar = output<void>();

  selectMenu(name: string): void {
    this.menuSelected.emit(name);
    this.closeSidebar.emit();
  }
}
