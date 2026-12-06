import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTripComponent implements OnInit {
  public editForm!: FormGroup;
  trip!: any;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    // Retrieve the trip code stashed in local storage
    let tripCode = localStorage.getItem('tripCode');
    if (!tripCode) {
      alert("Something's wrong, couldn't find where I stashed tripCode!");
      this.router.navigate(['']);
      return;
    }

    // Initialize the form schema
    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });

    // Fetch the trip from the database and populate the form
    this.tripService.getTrip(tripCode).subscribe({
      next: (value: any) => {
        this.trip = value;

        // The backend might return an array of one item or a single object
        let data = Array.isArray(value) ? value[0] : value;

        // Strip the timestamp off the date string so it formats correctly in the HTML date picker
        if (data && data.start) {
          data.start = data.start.split('T')[0];
        }

        this.editForm.patchValue(data);
      },
      error: (error: any) => {
        console.error('Error fetching trip:', error);
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.editForm.valid) {
      this.tripService.updateTrip(this.editForm.value).subscribe({
        next: (value: any) => {
          this.router.navigate(['']);
        },
        error: (error: any) => {
          console.error('Error updating trip:', error);
        }
      });
    }
  }

  get f() { return this.editForm.controls; }
}
