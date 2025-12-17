import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { IonInput, IonButton, IonText, IonCardTitle, IonCardHeader, IonCardSubtitle, IonCardContent, IonCard } from '@ionic/angular/standalone'
import { TrianguloEscaleno } from '../models/TrianguloEscaleno'

@Component({
  selector: 'app-triangle',
  templateUrl: './triangle.component.html',
  styleUrls: ['./triangle.component.scss'],
  standalone: true,
  imports: [IonCard, IonCardContent, IonCardSubtitle, IonCardHeader, IonCardTitle, IonText,  IonInput, IonButton, ReactiveFormsModule, CommonModule ]
})
export class TriangleComponent implements OnInit {
  perimetro!: number

  constructor() { }

  get ladoA() { return this.triangle.get('ladoA') }
  get ladoB() { return this.triangle.get('ladoB') }
  get ladoC() { return this.triangle.get('ladoC') }

  triangle = new FormGroup({
    ladoA: new FormControl(0, [ Validators.required, Validators.min(0) ]),
    ladoB: new FormControl(0, [ Validators.required, Validators.min(0) ]),
    ladoC: new FormControl(0, [ Validators.required, Validators.min(0) ]),
  })

  calcularPerimetro() {
    if (!this.triangle.valid) return

    ;this.perimetro = new TrianguloEscaleno(
      this.triangle.value.ladoA ?? 0,
      this.triangle.value.ladoB ?? 0,
      this.triangle.value.ladoC ?? 0,
    )
    .calcularPerimetro()
  }

  ngOnInit() {}

}
