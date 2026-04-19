import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { HideButtonDirective } from '../shared/directives/hide-button.directive';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../shared/components/dialog/dialog.component';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-about',
  imports: [HideButtonDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  dialog = inject(MatDialog);
  route = inject(ActivatedRoute);
  data = toSignal(this.route.data.pipe(map(d => d?.['content'])));


  oneTimeLogic() {
    this.dialog.open(DialogComponent, { data: { name: 'Gabi' } });
  }
}
