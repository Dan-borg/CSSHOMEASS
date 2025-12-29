import { Component } from '@angular/core';
import { NgIf, LowerCasePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { StockStatusPipe } from '../../pipes/stock-status-pipe';
import { Record } from '../../models/record';

@Component({
  selector: 'app-record-details',
  standalone: true,
  imports: [
    NgIf,
    LowerCasePipe,     
    StockStatusPipe    
  ],
  templateUrl: './record-details.html',
  styleUrl: './record-details.css'
})
export default class RecordDetailsComponent {
  record?: Record;

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const records: Record[] = [
      {
        id: 1,
        title: 'Greatest Hits',
        customerId: '123A',
        customerLastName: 'Smith',
        format: 'Vinyl',
        genre: 'Rock',
        stock: 5
      },
      {
        id: 2,
        title: 'Jazz Classics',
        customerId: '456B',
        customerLastName: 'Brown',
        format: 'CD',
        genre: 'Jazz',
        stock: 2
      }
    ];

    this.record = records.find(r => r.id === id);
  }
}
