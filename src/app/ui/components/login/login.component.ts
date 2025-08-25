import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from 'src/app/services/ui/custom-toastr.service';
import { AuthService } from 'src/app/services/common/models/auth.service';
import { Login_User } from 'src/app/contracts/login_user';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  showPassword = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private toastr: CustomToastrService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.createLoginForm();
  }

  createLoginForm(): void {
    this.loginForm = this.formBuilder.group({
      usernameOrEmail: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const formValue = this.loginForm.value;
      
      const loginData: Login_User = {
        usernameOrEmail: formValue.usernameOrEmail,
        password: formValue.password
      };
      
      try {
        const result = await this.authService.login(
          loginData,
          () => {
            // Success callback
            this.isLoading = false;
            this.toastr.message('Login successful!', 'Welcome!', {
              messageType: ToastrMessageType.Success,
              position: ToastrPosition.TopRight
            });
            this.router.navigate(['/']);
          },
          (errorMessage: string) => {
            // Error callback
            this.isLoading = false;
            this.toastr.message(errorMessage, 'Login Failed', {
              messageType: ToastrMessageType.Error,
              position: ToastrPosition.TopRight
            });
          }
        );
        
        // Handle response if needed
        if (!result.success && result.message) {
          this.isLoading = false;
          this.toastr.message(result.message, 'Login Failed', {
            messageType: ToastrMessageType.Error,
            position: ToastrPosition.TopRight
          });
        }
        
      } catch (error) {
        this.isLoading = false;
        this.toastr.message('An unexpected error occurred. Please try again.', 'Error', {
          messageType: ToastrMessageType.Error,
          position: ToastrPosition.TopRight
        });
      }
    } else {
      this.markFormGroupTouched();
      this.toastr.message('Please fill in all required fields correctly.', 'Validation Error', {
        messageType: ToastrMessageType.Warning,
        position: ToastrPosition.TopRight
      });
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) {
        if (fieldName === 'usernameOrEmail') {
          return 'Username or Email is required';
        }
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return `Password must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
    }
    return '';
  }
}
