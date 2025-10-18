import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [ Menu, Header, RouterOutlet],
  template:`
    <div class="w-full h-full flex bg-gray-300">
      <app-menu />
      <div class="w-[90vw] h-[90vh] bg-[#ccc]">
        <app-header />
        <router-outlet />
      </div>
    </div>
    `,
  styles:``
})
export class App {
  protected readonly title = signal('Qbendicion');
}
