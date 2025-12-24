import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true,
})
export class HoverHighlightDirective {
  @Input() hoverScale = 1.03; // можна міняти
  @HostBinding('class.is-hovered') isHovered = false;
  @HostBinding('style.transform') transform = '';
  @HostBinding('style.transition') transition = 'transform 120ms ease, box-shadow 120ms ease';

  @HostListener('mouseenter')
  onEnter(): void {
    this.isHovered = true;
    this.transform = `scale(${this.hoverScale})`;
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.isHovered = false;
    this.transform = '';
  }
}
