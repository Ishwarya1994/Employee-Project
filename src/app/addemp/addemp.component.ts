import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EmpserviceService } from '../empservice.service';
import { Router } from '@angular/router';
import { Employee } from '../employee';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-addemp',
  standalone: false,
  templateUrl: './addemp.component.html',
  styleUrl: './addemp.component.css'
})
export class AddempComponent {
   empForm!:FormGroup;
  
   constructor(private fb:FormBuilder,private empService:EmpserviceService,private router:Router,private snackBar:MatSnackBar) {
    this.empForm=this.fb.group({
    id:['',Validators.required],
    name:['',Validators.required],
    role:['',[Validators.required,Validators.minLength(5)]],
        });
    }
   onSubmit(): void {
  //  console.log(this.empForm);
     this.empService.addEmployee(this.empForm.value).subscribe((response) => {
      //  console.log('Employee added successfully:', response);
        this.snackBar.open('Employee added successfully', 'Close', {
          duration: 2000,
          panelClass: ['snackbar-success'],
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
       this.router.navigate(['/listemp']);
     }, (error) => {
       console.error('Error adding employee:', error);
     }
       
    );
   }
}
