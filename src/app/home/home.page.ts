import { Component } from '@angular/core';
import { IonicModule}from '@ionic/angular'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports:[IonicModule,FormsModule,CommonModule,CirculoComponent,TrianguloComponent],
})

export class HomePage {
  figuraElegida: string = "";
  
  constructor() {}
}
