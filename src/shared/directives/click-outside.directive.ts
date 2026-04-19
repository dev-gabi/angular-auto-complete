import { Directive, ElementRef, HostListener, output } from '@angular/core';

@Directive({
  selector: '[appClickOutside]'
})
export class ClickOutsideDirective {

  constructor(private el: ElementRef) { }
  clickOutside = output<void>();

  @HostListener('document:click', ['$event.target'])
  public onDocumentClick(targetElement: HTMLElement) {
    const clickedInside = this.el.nativeElement.contains(targetElement);
    if (!clickedInside) {

      this.clickOutside.emit();
    }
  }


}
