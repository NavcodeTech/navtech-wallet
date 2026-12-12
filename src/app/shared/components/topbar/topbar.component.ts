
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-topbar',
  standalone: true,
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent {

  readonly title = input('Dashboard');

  readonly searchText = input('');

  readonly userName = input('Naveen');

  readonly searchChanged = output<string>();

  readonly menuToggle = output<void>();

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChanged.emit(value);
  }
}
