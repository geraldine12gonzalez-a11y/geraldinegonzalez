import { Component, OnInit } from '@angular/core';
import { Circulo } from '../figura-geometrica';
import { IonicModule}from '@ionic/angular'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports:[IonicModule,FormsModule,CommonModule]

}
)

export class CirculoComponent {
  radio: number = 0;
  resultado: string = "";

  constructor() { }

calcularPerimetro(){
  const circulo = new Circulo(this.radio)
  const p = circulo.calcularPerimetro().toFixed(2)
  this.resultado = "El perímetro es " + p + " cm"
}  

}
