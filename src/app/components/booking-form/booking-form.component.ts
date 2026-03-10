import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TravelService } from '../../services/travel.service';
import { Booking } from '../../models/booking.model';
import { Package } from '../../models/package.model';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, 
    MatFormFieldModule, MatInputModule, MatButtonModule, 
    MatDatepickerModule, MatNativeDateModule, MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  bookingForm!: FormGroup;
  packageId!: string;
  selectedPackage!: Package;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private travelService: TravelService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.packageId = this.route.snapshot.paramMap.get('id')!;
    
    this.travelService.getPackageById(this.packageId).subscribe(pkg => {
      this.selectedPackage = pkg;
    });

    this.bookingForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9+() -]{10,15}$')]],
      travelDate: ['', Validators.required],
      numberOfTravelers: [1, [Validators.required, Validators.min(1), Validators.max(20)]]
    });
  }

  onSubmit(): void {
    if (this.bookingForm.valid && this.selectedPackage) {
      this.isSubmitting = true;
      const formValue = this.bookingForm.value;
      
      const newBooking: Booking = {
        packageId: this.packageId,
        customerName: formValue.customerName,
        email: formValue.email,
        phone: formValue.phone,
        travelDate: new Date(formValue.travelDate).toISOString(),
        numberOfTravelers: formValue.numberOfTravelers,
        totalPrice: this.selectedPackage.price * formValue.numberOfTravelers
      };

      this.travelService.createBooking(newBooking).subscribe({
        next: () => {
          this.snackBar.open('Booking confirmed successfully!', 'Close', { duration: 3000 });
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.snackBar.open('Error creating booking. Try again later.', 'Close', { duration: 3000 });
          this.isSubmitting = false;
        }
      });
    } else {
      this.bookingForm.markAllAsTouched();
    }
  }

  get totalPrice(): number {
    if (!this.selectedPackage) return 0;
    const travelers = this.bookingForm.get('numberOfTravelers')?.value || 1;
    return this.selectedPackage.price * travelers;
  }
}
