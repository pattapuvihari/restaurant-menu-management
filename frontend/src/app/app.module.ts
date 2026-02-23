import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { AdminComponent } from './components/admin/admin.component';
import { MenuFormComponent } from './components/admin/menu-form/menu-form.component';
import { MenuSearchComponent } from './components/admin/menu-search/menu-search.component';
import { LoginComponent } from './components/login/login.component';
import { UserCreateComponent } from './components/admin/user-create/user-create.component';

@NgModule({
  declarations: [
    AppComponent,
    MenuListComponent,
    AdminComponent,
    MenuFormComponent,
    MenuSearchComponent,
    LoginComponent,
    UserCreateComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
