import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stockStatus',
  standalone: true
})
export class StockStatusPipe implements PipeTransform {
  transform(quantity: number): string {
    if (quantity > 3) return 'In Stock';
    if (quantity >= 1) return 'Low Stock';
    return 'Out of Stock';
  }
}
