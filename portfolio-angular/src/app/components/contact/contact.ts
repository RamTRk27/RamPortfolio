
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface ContactResponse {
  success: boolean;
  message: string;
}

// Prevents users from submitting only spaces.
const noWhitespaceValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = String(control.value ?? '');
  return value.trim().length > 0 ? null : { whitespace: true };
};

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  // private readonly apiUrl = 'http://localhost:5134/api/contact';
  private readonly apiUrl = `${environment.apiUrl}/contact`;

  submitted = false;
  isSubmitting = false;
  isSuccess = false;
  serverError = '';

  contactForm = this.fb.nonNullable.group({
    name: [
      '',
      [
        Validators.required,
        noWhitespaceValidator,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]
    ],
    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    subject: [
      '',
      [
        Validators.required,
        noWhitespaceValidator,
        Validators.minLength(3),
        Validators.maxLength(150)
      ]
    ],
    message: [
      '',
      [
        Validators.required,
        noWhitespaceValidator,
        Validators.minLength(10),
        Validators.maxLength(3000)
      ]
    ]
  });

  submitForm(): void {
    this.submitted = true;
    this.serverError = '';

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    const payload = this.contactForm.getRawValue();

    // Remove unnecessary spaces around the submitted values.
    const request = {
      name: payload.name.trim(),
      email: payload.email.trim(),
      subject: payload.subject.trim(),
      message: payload.message.trim()
    };

    this.http.post<ContactResponse>(this.apiUrl, request).subscribe({
      next: (response) => {
        this.isSubmitting = false;

        if (response.success) {
          this.isSuccess = true;
          this.contactForm.reset();
          this.submitted = false;
        } else {
          this.serverError =
            response.message || 'Unable to send your message. Please try again.';
        }
      },
      error: (error) => {
        this.isSubmitting = false;

        this.serverError =
    error.error?.message ||
    "We couldn't send your message. Please check your connection and try again.";

      }
    });
  }

  sendAnotherMessage(): void {
    this.isSuccess = false;
    this.serverError = '';
    this.submitted = false;
    this.contactForm.reset();
  }
}
