import { Component } from '@angular/core';
import { Header } from '../header/header';

@Component({
  selector: 'app-main',
  imports: [Header],
  template: `
    <div class="w-[90vw] h-[90vh] bg-[#ccc]">
      <app-header />
      <div class="w-full h-full flex">
        <div class="w-1/2 h-[90vh] bg-[#ccc]">
          <p class=" P font-bold text-6xl text-center">¡Con el toque bendito <span class=" P font-bold text-6xl text-[#D62828]">que te encanta!</span></p>
          <p class="PP w-150 text-2xl ">
            En Q'Bendición transformamos las carnes, arepas y plátanos en momentos irresistibles.
            Ven y prueba lo que todos llaman una verdadera delicia hecha con amor.
          </p>
        </div>
        <div class="w-1/2 h-[90vh] bg-[#ccc] flex justify-center">
          <img src="arepas.png" alt="Arepas" class="w-130 h-130  rounded-[20px]">
        </div>
      </div>
    </div>
  `,
  styles: `
  img{
    margin-top: 2rem;
    box-shadow:0px 0px 10px 2px;

  }
  .P{
    font-family: 'Lobster', cursive;
    margin-top: 2rem;
    width: 100%;
  }
  
  .PP{
    margin-top: 5rem;
    font-family: 'Nunito', sans-serif;
    margin-left: 1rem;
  }
  `,
})
export class Main {}
