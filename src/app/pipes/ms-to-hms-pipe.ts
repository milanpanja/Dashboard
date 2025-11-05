import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'msToHms' })
export class MsToHmsPipe implements PipeTransform {
  transform(ms: number | null | undefined): string {
    const totalMs = ms ?? 0;

    // compute step-by-step to avoid mistakes:
    const totalSec = Math.floor(totalMs / 1000); // total seconds
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
}
