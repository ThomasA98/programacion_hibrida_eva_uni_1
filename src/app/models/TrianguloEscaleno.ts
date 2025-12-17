import { FiguraGeometrica } from './FiguraGeometrica'

export class TrianguloEscaleno extends FiguraGeometrica {
    constructor(
        private ladoA: number,
        private ladoB: number,
        private ladoC: number,
    ) { super('triangulo escaleno') }

    override calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC
    }
}
