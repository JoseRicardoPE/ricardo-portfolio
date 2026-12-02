import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-item',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-item.html',
  styleUrl: './nav-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavItem {
  readonly label = input.required<string>();
  readonly route = input.required<string>();
  readonly activated = output<void>();

  onClick(): void {
    this.activated.emit();
  }
}
