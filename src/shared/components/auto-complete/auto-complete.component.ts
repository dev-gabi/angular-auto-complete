import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

@Component({
  selector: 'app-auto-complete',
  imports: [ClickOutsideDirective],
  templateUrl: './auto-complete.component.html',
  styleUrl: './auto-complete.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    multi: true,
    useExisting: AutoCompleteComponent
  }]
})
export class AutoCompleteComponent implements ControlValueAccessor {
  showList = false;
  value = '';
  onChange: any = () => { };
  onTouched: any = () => { };
  list = input.required<string[]>();
  filteredList = signal<string[]>([])

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onInput(event: any) {
    const val = event.target.value;
    this.onChange(val);
    this.onTouched();
  }

  onSelectValue(value: string) {
    this.value = value;
    this.onChange(this.value);
    this.onTouched();
    this.showList = false;
  }
  onClickOutside() {
    this.showList = false;
  }

}