import { Component, EventEmitter, Output } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-menu-search',
  templateUrl: './menu-search.component.html',
  styleUrls: ['./menu-search.component.css']
})
export class MenuSearchComponent {
  searchQuery: string = '';
  searchResults: any[] = [];
  isSearching: boolean = false;

  @Output() itemSelected = new EventEmitter<any>();

  constructor(private api: ApiService) { }

  onSearch() {
    if (!this.searchQuery.trim()) {
      this.searchResults = [];
      return;
    }

    this.isSearching = true;
    this.api.searchMenu(this.searchQuery).subscribe({
      next: (data) => {
        this.searchResults = data;
        this.isSearching = false;
      },
      error: () => this.isSearching = false
    });
  }

  selectItem(item: any) {
    this.itemSelected.emit(item);
    this.searchResults = [];
    this.searchQuery = '';
  }
}
