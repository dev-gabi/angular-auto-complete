import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { IntroductionState } from '../models/introduction-state.model';
import { RxState } from '@rx-angular/state';
import { IndtroductionService } from '../services/indtroduction.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { AutoCompleteComponent } from '../../shared/components/auto-complete/auto-complete.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormConst } from '../const/form.const';
import { Subscription, switchMap, take } from 'rxjs';
import { Destroy } from '../../shared/utils/destroy-util';
import { AutoComplete2Component } from '../../shared/components/auto-complete-2/auto-complete-2.component';

@Component({
  selector: 'app-first-step',
  imports: [AutoCompleteComponent, ReactiveFormsModule, AutoComplete2Component],
  templateUrl: './first-step.component.html',
  styleUrl: './first-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class FirstStepComponent {
  state = inject(RxState<IntroductionState>);
  service = inject(IndtroductionService);
  data = toSignal(this.service.getStepData(1))
  fb = inject(FormBuilder);
  form: FormGroup;
  selectedCity = signal<string>('');
  formConst = FormConst;
  
  //option 1: subscribe value changes to update cities from parent component
//#region option 1
  cities = signal<string[]>([]);
  constructor() {
     this.service.getInitialCities().pipe(take(1)).subscribe(cities => this.cities.set(cities));

    this.form = this.fb.group({
      [FormConst.controlNames.autoComplete]: ['', this.formConst.Validators.autoComplete]
    })

    const sub: Subscription = this.form.controls[FormConst.controlNames.autoComplete].valueChanges
      .pipe(switchMap(v => this.service.getFilteredCities(v)))
      .subscribe(cities => {
        this.cities.set(cities ?? []);

      })

    Destroy(() => sub.unsubscribe());
  }
//#endregion

//#region option 2
//option 2: pass a function to handle cities list update inside auto-complete component
  handleCitiesListUpdate = (inputValue: string) => {
    return this.service.getFilteredCities(inputValue).pipe(take(1));
  }
//option 2: pass a function to handle cities list initialization inside auto-complete component
  initCitiesList = () => {
    return this.service.getInitialCities().pipe(take(1));
  }

  onNextStep() {
    this.state.set({ 'stepNum': 2 })
  }
}
