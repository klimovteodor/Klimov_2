import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 18, suffix = '…'): string {
    const v = (value ?? '').trim();
    if (v.length <= limit) return v;
    return v.slice(0, limit).trimEnd() + suffix;
  }
}
