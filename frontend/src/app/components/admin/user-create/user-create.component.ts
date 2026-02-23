import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.css']
})
export class UserCreateComponent {
  userForm: FormGroup;
  loading: boolean = false;
  success: boolean = false;

  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['user', Validators.required]
    });
  }

  onSubmit() {
    if (this.userForm.invalid) return;

    this.loading = true;
    this.auth.createUser(this.userForm.value).subscribe({
      next: () => {
        this.success = true;
        this.userForm.reset({ role: 'user' });
        this.loading = false;
        setTimeout(() => this.success = false, 3000);
      },
      error: () => this.loading = false
    });
  }
}
