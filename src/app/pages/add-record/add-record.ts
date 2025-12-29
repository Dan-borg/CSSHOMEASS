import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-add-record',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './add-record.html',
  styleUrl: './add-record.css'
})
export default class AddRecordComponent {
  recordForm: any;

  constructor(private fb: FormBuilder) {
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
  }

  submit() {
    if (this.recordForm.valid) {
      console.log(this.recordForm.value);
      alert('Record added successfully');
      this.recordForm.reset();
    }
  }
}
