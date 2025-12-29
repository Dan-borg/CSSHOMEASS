import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-update-record',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './update-record.html',
  styleUrl: './update-record.css'
})
export default class UpdateRecordComponent {
  recordForm: any;
  recordId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.recordForm = this.fb.group({
      recordTitle: ['', Validators.required],
      artist: ['', Validators.required],
      customerId: ['', [
        Validators.required,
        Validators.pattern(/^\d+[A-Za-z]$/)
      ]],
      customerLastName: ['', Validators.required],
      contactNumber: ['', [
        Validators.required,
        Validators.pattern(/^\d{8,}$/)
      ]],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      format: ['', Validators.required],
      genre: ['', Validators.required]
    });

    this.recordId = Number(this.route.snapshot.paramMap.get('id'));

    // TEMP mock data (later from service)
    const mockRecord = {
      recordTitle: 'Test Record',
      artist: 'Test Artist',
      customerId: '123A',
      customerLastName: 'Smith',
      contactNumber: '99887766',
      email: 'test@test.com',
      format: 'Vinyl',
      genre: 'Rock'
    };

    this.recordForm.patchValue(mockRecord);
  }

  submit() {
    if (this.recordForm.valid) {
      console.log('Updated record:', this.recordForm.value);
      alert('Record updated');
      this.router.navigate(['/records']);
    }
  }
}
