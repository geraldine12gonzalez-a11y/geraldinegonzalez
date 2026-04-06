import { Component, OnInit } from '@angular/core';
import { TrianguloEscaleno } from '../figura-geometrica';
import { IonicModule}from '@ionic/angular'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
   imports:[IonicModule,FormsModule,CommonModule]

})

export class TrianguloComponent {
  ladoA: number = 0;
  ladoB: number = 0;
  ladoC: number = 0;
  resultado: string="";
  triangulo= new TrianguloEscaleno(0,0,0);

  constructor() { }

  calcularPerimetro(){
    this.triangulo.ladoA = this.ladoA
    this.triangulo.ladoB = this.ladoB
    this.triangulo.ladoC = this.ladoC
    const p = this.triangulo.calcularPerimetro();
    this.resultado = "El perímetro es " + p;
  }
}
