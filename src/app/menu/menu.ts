import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";



@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  template: `
  
  <div class=" menu w-[10vw] h-full bg-[#ccccc] flex items-center flex-col">
    <img class="w-30 h-30 rounded-full border-2 flex border-black" src="image.png" alt="imagen">

    <ul class="flex flex-col h-50 gap-2">
      <li><a routerLink="/">Home</a></li>
      <li><a routerLink="/ubicacion">Ubicación</a></li>
      <li><a routerLink="/productos">Menu</a></li>
    </ul>
  </div>
  
  `,
  styles:`

  li{
    font-weight: bold;
    transition: all .3s ease-in-out;
  }
  
  li:hover{
    color:#D62828;
    cursor: pointer;
  }
  
  .menu{
    padding-top:.5rem;
  }

  img{
    margin-bottom:2rem;
  }

  
  `
})
export class Menu {


  
}
