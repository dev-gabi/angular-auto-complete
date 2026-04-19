import { ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { Observable, take } from 'rxjs';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

@Component({
  selector: 'app-auto-complete-2',
  imports: [ClickOutsideDirective],
  templateUrl: './auto-complete-2.component.html',
  styleUrl: './auto-complete-2.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AutoComplete2Component {
  showList = false;
  list = signal<string[]>([]);
  value = signal<string>('');
  selectedValue = model<string>('');
  initList = input.required<() => Observable<string[] | undefined>>();
  updateList = input.required<(inputValue: string) => Observable<string[] | undefined>>();

  ngOnInit() {
    this.initList()().pipe(take(1)).subscribe(cities => this.list.set(cities ?? []));
  }

  onInput(event: any) {
    const val = event.target.value;
    this.value.set(val);
    this.executeUpdate(val);
  }

  onSelectValue(value: string) {
    this.value.set(value);
    this.selectedValue.set(value);
    this.executeUpdate(value);
    this.showList = false;
  }

  onClickOutside() {
    this.initList()().pipe(take(1)).subscribe(cities => this.list.set(cities ?? []));
    this.showList = false;
  }

  private executeUpdate(value: string) {
    this.updateList()(value).pipe(take(1)).subscribe(cities => this.list.set(cities ?? []));
  }
}
