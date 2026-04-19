import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RxState } from '@rx-angular/state';
import { IntroductionState } from './models/introduction-state.model';
import { NgComponentOutlet } from '@angular/common';
import { FirstStepComponent } from './first-step/first-step.component';
import { SecondStepComponent } from './second-step/second-step.component';

@Component({
  selector: 'app-introduction-form',
  imports: [NgComponentOutlet, NgComponentOutlet],
  templateUrl: './introduction-form.component.html',
  styleUrl: './introduction-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntroductionFormComponent {
  state = inject(RxState<IntroductionState>);
  component: any;

  constructor() {
    this.state.set({ stepNum: 1 })
  }

  stepChangeEffect = effect(() => {
    this.component = this.state.signal('stepNum')() === 1 ? FirstStepComponent : SecondStepComponent;
  })
}
