import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-more-description',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './more-description.component.html',
  styleUrl: './more-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoreDescriptionComponent {

}
