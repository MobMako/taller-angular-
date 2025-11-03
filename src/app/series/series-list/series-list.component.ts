import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SerieService } from '../../serie.service';
import { Serie } from '../../serie';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.css'],
  standalone: true,
  imports: [CommonModule]
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  seasonsAverage: number = 0;

  constructor(private serieService: SerieService) {}
  
  ngOnInit(): void {
    this.serieService.getSeries().subscribe(series => {
      this.series = series;
      this.calculateAverage();
    });
  }

  onSerieSelected(serie: Serie): void {
    this.selectedSerie = serie;
  }

  private calculateAverage(): void {
    const totalSeasons = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    this.seasonsAverage = totalSeasons / this.series.length;
  }
}