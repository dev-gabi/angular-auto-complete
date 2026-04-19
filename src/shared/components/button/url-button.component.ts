import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { matIcons } from '../../types/mat-icons.type';

@Component({
  selector: '[app-url-button]',
  imports: [],
  templateUrl: './url-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UrlButtonComponent {
  icon = input<matIcons>();
}
