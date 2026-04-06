export abstract class FiguraGeometrica {
    nombre: string;

    constructor(nombre: string){
        this.nombre = nombre;
    }

    abstract calcularPerimetro():number;

}

//Clase Círculo
export class Circulo extends FiguraGeometrica{
    radio: number;

    constructor(radio: number){
        super('circulo');
        this.radio = radio;
    }

    override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

//Clase Triángulo Escaleno
export class TrianguloEscaleno extends FiguraGeometrica{
    ladoA: number;
    ladoB: number;
    ladoC: number;

    constructor(ladoA: number,ladoB: number, ladoC: number){
        super('TrianguloEscaleno');
        this.ladoA = ladoA;
        this.ladoB = ladoB;
        this.ladoC = ladoC;
    }

    override calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC;
    }
}
 //Clase Triángulo Equilátero
 export class TrianguloEquilatero extends TrianguloEscaleno{
    constructor(ladoA: number){
        super(ladoA,ladoA,ladoA);
        this.nombre = 'TrianguloEquilatero';
    }
 }
