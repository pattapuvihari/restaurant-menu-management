import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  currentUser: any;

  constructor(public auth: AuthService) {
    this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  onLogout() {
    this.auth.logout();
  }
}
