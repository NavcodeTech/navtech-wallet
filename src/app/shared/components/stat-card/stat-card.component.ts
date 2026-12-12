
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardStat } from '../../models/dashboard.model';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss'
})
export class StatCardComponent {

  readonly stat = input.required<DashboardStat>();

}
