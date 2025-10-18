import { Component } from '@angular/core';
import { LucideAngularModule, MapPin, Phone, Clock4} from 'lucide-angular';

@Component({
  selector: 'app-ubicacion',
  imports: [LucideAngularModule],
  templateUrl: './ubicacion.html'
})
export class Ubicacion {

  readonly mapPin = MapPin
  readonly phone = Phone
  readonly clock4 = Clock4

}
