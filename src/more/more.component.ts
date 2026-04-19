import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-more',
  imports: [],
  templateUrl: './more.component.html',
  styleUrl: './more.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoreComponent {
  route = inject(ActivatedRoute);
  data = toSignal(this.route.data);
  moreData = computed(() => this.data()?.['moreData'])

}
