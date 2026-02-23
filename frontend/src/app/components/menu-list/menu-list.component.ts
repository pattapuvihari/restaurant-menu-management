import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.css'],
  animations: [
    trigger('listAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(50px)' }),
          stagger('100ms', [
            animate('600ms cubic-bezier(0.35, 0, 0.25, 1)',
              style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class MenuListComponent implements OnInit {
  menuItems: any[] = [];
  filteredItems: any[] = [];
  categories = ['All', 'Appetizers', 'Main Course', 'Breads', 'Desserts', 'Beverages'];
  activeCategory = 'All';
  loading = true;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.loadMenu();
  }

  loadMenu() {
    this.loading = true;
    this.api.getMenu().subscribe({
      next: (data) => {
        this.menuItems = data;
        this.filterByCategory('All');
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  filterByCategory(category: string) {
    this.activeCategory = category;
    if (category === 'All') {
      this.filteredItems = this.menuItems;
    } else {
      this.filteredItems = this.menuItems.filter(item => item.category === category);
    }

    // Smooth scroll to top of list on filter
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
