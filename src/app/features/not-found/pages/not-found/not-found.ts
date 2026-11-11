import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonLink } from '../../../../design-system/button-link/button-link';

@Component({
  selector: 'app-not-found',
  imports: [TranslatePipe, ButtonLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {}
