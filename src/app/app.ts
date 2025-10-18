import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { Main } from './main/main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, Main],
  template:`
    <div class="w-full h-full flex bg-gray-300">
      <app-menu />
      <app-main />
    </div>
    `,
  styles:``
})
export class App {
  protected readonly title = signal('Qbendicion');
}
