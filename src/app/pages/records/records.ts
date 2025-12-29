import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { RecordsService } from '../../services/records';
import { AuthService } from '../../services/auth';
import { Record } from '../../models/record';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './records.html',
  styleUrls: ['./records.css']
})
export default class RecordsComponent implements OnInit {

  records: Record[] = [];

  genreColors: any = {
    Rock: '#f8d7da',
    Jazz: '#d1ecf1',
    Pop: '#d4edda',
    Classical: '#fff3cd'
  };

  constructor(
    private recordsService: RecordsService,
    public auth: AuthService
  ) { }

  ngOnInit(): void {
    this.recordsService.getRecords().subscribe(data => {
      this.records = data;
    });
  }

  getGenreColor(genre: string): string {
    return this.genreColors[genre] || '#ffffff';
  }

  deleteRecord(id: number): void {
    this.recordsService.deleteRecord(id).subscribe(() => {
      this.records = this.records.filter(r => r.id !== id);
    });
  }

  // EXCEL EXPORT
  exportExcel(): void {
    const data = this.records.map(r => ({
      ID: r.id,
      CustomerID: r.customerId,
      LastName: r.customerLastName,
      Format: r.format,
      Genre: r.genre
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Records');

    const buffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const blob = new Blob([buffer], {
      type: 'application/octet-stream'
    });

    saveAs(blob, 'music-records.xlsx');
  }

  // PDF EXPORT
  exportPDF(): void {
    const doc = new jsPDF();

    autoTable(doc, {
      head: [['ID', 'Customer ID', 'Last Name', 'Format', 'Genre']],
      body: this.records.map(r => [
        r.id,
        r.customerId,
        r.customerLastName,
        r.format,
        r.genre
      ]),
      didParseCell: (data) => {
        if (data.section === 'body') {
          const genre = this.records[data.row.index].genre;

          if (genre === 'Rock') data.cell.styles.fillColor = [248, 215, 218];
          if (genre === 'Jazz') data.cell.styles.fillColor = [209, 236, 241];
          if (genre === 'Pop') data.cell.styles.fillColor = [212, 237, 218];
          if (genre === 'Classical') data.cell.styles.fillColor = [255, 243, 205];
        }
      }
    });

    doc.save('music-records.pdf');
  }
}
