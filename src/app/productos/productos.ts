import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {data} from './comidas'

@Component({
  selector: 'app-productos',
  imports: [ CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {
  asados = data.asados
  arepas = data.arepas
  platanos = data.platanos
}
