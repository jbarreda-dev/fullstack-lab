import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateDMY',
  standalone: true,
})
export class DateDmyPipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    if (!value) return '';
    const d = new Date(value);

    const pad = (n: number) => String(n).padStart(2, '0');
    const day = pad(d.getDate());
    const month = pad(d.getMonth() + 1);
    const year = d.getFullYear();
    const hours = pad(d.getHours());
    const mins = pad(d.getMinutes());

    return `${day}/${month}/${year} ${hours}:${mins}`;
  }
}
