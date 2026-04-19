import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RxState } from '@rx-angular/state';
import { IntroductionState } from '../models/introduction-state.model';
import { IndtroductionService } from '../services/indtroduction.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-second-step',
  imports: [],
  templateUrl: './second-step.component.html',
  styleUrl: './second-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SecondStepComponent {
  state = inject(RxState<IntroductionState>);
  service = inject(IndtroductionService);
  data = toSignal(this.service.getStepData(2))

  onPreviousStep() {
    this.state.set({ 'stepNum': 1 })
  }
}
