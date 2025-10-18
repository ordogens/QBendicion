import { Component } from '@angular/core';
import { LucideAngularModule, Star,Plus} from 'lucide-angular';

@Component({
  standalone: true,
  selector: 'app-main',
  imports: [LucideAngularModule],
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
})
export class Main {
  readonly FileIcon = Star;
  readonly PlusIcon = Plus

}
