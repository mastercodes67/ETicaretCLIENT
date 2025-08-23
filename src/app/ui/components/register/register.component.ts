import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent extends BaseComponent implements OnInit {
  registerForm: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    spinner: NgxSpinnerService,
    private toastr: ToastrService
  ) {
    super(spinner);
    this.registerForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10,11}$/)]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)]],
      confirmPassword: ['', [Validators.required]],
      termsAccepted: [false, [Validators.requiredTrue]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Component initialization
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    if (confirmPassword && confirmPassword.errors?.['passwordMismatch']) {
      delete confirmPassword.errors['passwordMismatch'];
      if (Object.keys(confirmPassword.errors).length === 0) {
        confirmPassword.setErrors(null);
      }
    }
    
    return null;
  }

  getErrorMessage(controlName: string): string {
    const control = this.registerForm.get(controlName);
    
    if (control?.hasError('required')) {
      return `${this.getFieldDisplayName(controlName)} zorunludur`;
    }
    
    if (control?.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      return `${this.getFieldDisplayName(controlName)} en az ${requiredLength} karakter olmalıdır`;
    }
    
    if (control?.hasError('maxlength')) {
      const requiredLength = control.getError('maxlength').requiredLength;
      return `${this.getFieldDisplayName(controlName)} en fazla ${requiredLength} karakter olmalıdır`;
    }
    
    if (control?.hasError('email')) {
      return 'Geçerli bir e-posta adresi giriniz';
    }
    
    if (control?.hasError('pattern')) {
      if (controlName === 'phoneNumber') {
        return 'Geçerli bir telefon numarası giriniz (10-11 haneli)';
      }
      if (controlName === 'password') {
        return 'Şifre en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter içermelidir';
      }
    }
    
    if (control?.hasError('passwordMismatch')) {
      return 'Şifreler eşleşmiyor';
    }
    
    return '';
  }

  getFieldDisplayName(controlName: string): string {
    const fieldNames: { [key: string]: string } = {
      firstName: 'Ad',
      lastName: 'Soyad',
      email: 'E-posta',
      phoneNumber: 'Telefon numarası',
      password: 'Şifre',
      confirmPassword: 'Şifre tekrarı'
    };
    return fieldNames[controlName] || controlName;
  }

  isFieldInvalid(controlName: string): boolean {
    const control = this.registerForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  async onSubmit(): Promise<void> {
    if (this.registerForm.invalid) {
      this.markFormGroupTouched();
      this.toastr.error('Lütfen form hatalarını düzeltiniz', 'Hata');
      return;
    }

    this.isLoading = true;
    this.showSpinner(SpinnerType.BallAtom);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success message
      this.toastr.success('Kayıt başarıyla tamamlandı!', 'Başarılı');
      
      // Redirect to login or home page
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1500);
      
    } catch (error) {
      this.toastr.error('Kayıt sırasında bir hata oluştu', 'Hata');
    } finally {
      this.isLoading = false;
      this.hideSpinnerType(SpinnerType.BallAtom);
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
