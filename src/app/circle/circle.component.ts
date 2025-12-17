import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { IonInput, IonButton, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular/standalone'
import { Circulo } from '../models/Circulo'

@Component({
  selector: 'app-circle',
  templateUrl: './circle.component.html',
  styleUrls: ['./circle.component.scss'],
  standalone: true,
  imports: [IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonText, IonButton, ReactiveFormsModule, IonInput, CommonModule ],
})
export class CircleComponent implements OnInit {
  perimetro = ''

  constructor() { }

  get radio() { return this.circle.get('radio') }

  circle = new FormGroup({
    radio: new FormControl(0, [ Validators.required, Validators.min(0) ]),
  })

  calcularPerimetro() {
    if (!this.circle.valid) return

    ;this.perimetro = new Circulo(this.circle.value.radio ?? 0)
      .calcularPerimetro()
      .toFixed(2)
  }

  ngOnInit() {}

}
