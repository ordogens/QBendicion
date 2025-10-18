import { Routes } from '@angular/router';
import {Main} from "./main/main";
import { Productos } from './productos/productos';
import { Ubicacion } from './ubicacion/ubicacion';

export const routes: Routes = [
    {path:"", component:Main},
    {path:"productos", component:Productos},
    {path:"ubicacion", component:Ubicacion},
    {path:"**", redirectTo:""} 
];
