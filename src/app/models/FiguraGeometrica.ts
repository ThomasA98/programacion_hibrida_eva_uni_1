export abstract class FiguraGeometrica {
    constructor(
        private nombre: String,
    ) {}

    abstract calcularPerimetro(): number
}
