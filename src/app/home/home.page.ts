import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, IonSelectOption, IonLabel, IonText }  from '@ionic/angular/standalone'
import { CircleComponent } from '../circle/circle.component'
import { TriangleComponent } from '../triangle/triangle.component'

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ CircleComponent, TriangleComponent, IonText, IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, IonSelectOption, FormsModule, CommonModule, IonLabel],
})
export class HomePage {

  selected = ''

  constructor() {}
}
