import { Component } from '@angular/core';
import { SeriesListComponent } from './series/series-list/series-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.css'],
  imports: [SeriesListComponent],
  standalone: true
})
export class AppComponent {}