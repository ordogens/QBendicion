import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  template: `
    <div class="w-full h-[10vh]  flex items-center justify-center ">
      <div
        class="header w-[99%] h-[8vh] bg-[#D62828] border-black border-2 text-white justify-between flex items-center rounded-b-2xl"
      >
        <p class="text-4xl font-bold">Q'Bendicion</p>
      </div>
    </div>
  `,
  styles: `
  
  .header{
    padding: 0 1rem 0 1rem;
  }
  
  `,
})
export class Header {}
