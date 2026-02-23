import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {
  selectedItem: any = null;

  onItemSelected(item: any) {
    this.selectedItem = item;
  }

  onFormSaved() {
    this.selectedItem = null;
    alert('Menu item saved successfully!');
  }

  onCancel() {
    this.selectedItem = null;
  }
}
