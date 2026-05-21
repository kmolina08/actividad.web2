import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { hasLift } from 'rxjs/internal/util/lift';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 nombre: string= "kei";
 edad: number= 17;
 ciudad: string= "cipo";
 activo: boolean= true

toggle ():void{
  this.activo= !this.activo;
}
 destacado: boolean= false;
 toggleDestacado():void{
  this.destacado= !this.destacado;
 }
}
