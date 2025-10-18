import { Component } from '@angular/core';



@Component({
  selector: 'app-menu',
  imports: [],
  template: `
  
  <div class=" menu w-[10vw] h-full bg-[#ccccc] flex items-center flex-col">
    <img class="w-30 h-30 rounded-full border-2 flex border-black" src="image.png" alt="imagen">

    <ul class="flex flex-col h-50 gap-2">
      <li>Home</li>
      <li>Contacto</li>
      <li>Ubicación</li>
      <li>Asados</li>
      <li>Arepas Rellenas</li>
      <li>Platanos rellenos</li>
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
