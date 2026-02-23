import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-menu-form',
  templateUrl: './menu-form.component.html',
  styleUrls: ['./menu-form.component.css']
})
export class MenuFormComponent implements OnChanges {
  @Input() editItem: any = null;
  @Output() formSaved = new EventEmitter<void>();
  @Output() cancelEdit = new EventEmitter<void>();

  menuForm: FormGroup;
  isSubmitting = false;

  categories = ['Appetizers', 'Main Course', 'Breads', 'Desserts', 'Beverages'];

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.menuForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      category: ['Main Course', Validators.required],
      imageUrl: [''],
      available: [true]
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['editItem'] && this.editItem) {
      this.menuForm.patchValue(this.editItem);
    }
  }

  onSubmit() {
    if (this.menuForm.invalid) return;

    this.isSubmitting = true;
    const data = this.menuForm.value;

    if (this.editItem && this.editItem._id) {
      this.api.updateMenuItem(this.editItem._id, data).subscribe({
        next: () => this.handleSuccess(),
        error: () => this.isSubmitting = false
      });
    } else {
      this.api.createMenuItem(data).subscribe({
        next: () => this.handleSuccess(),
        error: () => this.isSubmitting = false
      });
    }
  }

  handleSuccess() {
    this.isSubmitting = false;
    this.menuForm.reset({ category: 'Main Course', available: true });
    this.formSaved.emit();
  }

  onCancel() {
    this.menuForm.reset({ category: 'Main Course', available: true });
    this.cancelEdit.emit();
  }
}
