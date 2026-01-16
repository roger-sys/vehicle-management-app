import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './vehicle-form.html',
  styleUrl: './vehicle-form.css'
})
export class VehicleFormComponent implements OnInit {
  vehicleForm: FormGroup;
  isEditMode = false;
  vehicleId: number | null = null;

  selectedFile: File | null = null;
  imagePreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.vehicleForm = this.fb.group({
      make: ['', Validators.required],
      model: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(0), Validators.max(new Date().getFullYear() + 1)]],
      licensePlate: ['', Validators.required],
      ownerName: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.vehicleId = +id;
      this.vehicleService.getVehicle(this.vehicleId).subscribe(vehicle => {
        this.vehicleForm.patchValue(vehicle);
        if (vehicle.photoUrl) {
          this.imagePreview = 'http://localhost:8080' + vehicle.photoUrl;
        }
      });
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      // Create preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.vehicleForm.valid) {
      if (this.isEditMode && this.vehicleId) {
        this.vehicleService.updateVehicle(this.vehicleId, this.vehicleForm.value, this.selectedFile || undefined).subscribe(() => {
          this.router.navigate(['/vehicles']);
        });
      } else {
        this.vehicleService.createVehicle(this.vehicleForm.value, this.selectedFile || undefined).subscribe(() => {
          this.router.navigate(['/vehicles']);
        });
      }
    }
  }
}
