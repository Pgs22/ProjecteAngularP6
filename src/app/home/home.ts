import { Component, OnInit } from '@angular/core';
import { ActivatedRoute,RouterLink,RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  //variables de clase que son atributos
  nom="Pepe"
  cognoms=""
  ruta_url="/user"
  constructor(private _activRoute:ActivatedRoute){}
  ngOnInit(): void{
    this._activRoute.paramMap.subscribe(
      params=>{
        this.nom=params.get("nom") || "";
        this.cognoms=params.get("nom") || "default";
      }
    )

  }
  //poner entre llaves en el home.html
  //<a [routerlink]="ruta_url">Ruta Variable</a>
  count=0;
  clickMe(){
    //Aqui cogemos el atributo de la clase con el this
    this.count++;
  }
}
