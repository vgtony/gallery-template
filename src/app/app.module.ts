import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FavoritesListComponent } from './favorites/favorites-list/favorites-list.component';
import { HeaderComponent } from './layout/header/header.component';
import { PhotoCardComponent } from './photos/photo-card/photo-card.component';
import { PhotoDetailComponent } from './photos/photo-detail/photo-detail.component';
import { PhotosListComponent } from './photos/photos-list/photos-list.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    PhotosListComponent,
    PhotoCardComponent,
    FavoritesListComponent,
    PhotoDetailComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
