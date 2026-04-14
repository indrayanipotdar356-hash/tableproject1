import { Component } from '@angular/core';
import { animals, apps, artPaintings, awards, beveragesMenu, citiesMetro, continents, desserts, festivals, flowers, gadgets, historicalBattles, hotels, insects, islands, landmarks, minerals, mountains, musicalBands, nationalParks, oceans, planets, planetsMoons, professions, rivers, sciDiscoveries, spices, tools, universities, vehiclesModels } from './model/table';
import { Itable1, Itable10, Itable11, Itable12, Itable13, Itable14, Itable15, Itable16, Itable17, Itable18, Itable19, Itable2, Itable20, Itable21, Itable22, Itable23, Itable24, Itable25, Itable26, Itable27, Itable28, Itable29, Itable3, Itable30, Itable4, Itable5, Itable6, Itable7, Itable8, Itable9 } from './const/table';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'tableproject1';

  table1: Array<Itable1>= planets;

  table2 :Array<Itable2>= mountains;

  table3 :Array<Itable3>=universities;

  table4 :Array<Itable4>=animals;

  table5 :Array<Itable5>=apps;

  table6:Array<Itable6>=continents;

  table7 :Array<Itable7>=desserts;

  table8:Array<Itable8>=oceans;

  table9:Array<Itable9>= gadgets;

  table10 :Array<Itable10> = landmarks;

  table11 :Array<Itable11> = vehiclesModels;

  table12 :Array<Itable12> = professions;

  table13 :Array<Itable13>= beveragesMenu;


  table14 :Array<Itable14>= flowers;

  table15:Array<Itable15>=hotels;

  table16 :Array<Itable16>=islands;

  table17 :Array<Itable17> = insects;

  table18 : Array<Itable18> = festivals;

  table19 :Array<Itable19> = rivers;

  table20 :Array<Itable20> = spices;

  table21 :Array<Itable21>=  tools;

  table22 :Array<Itable22> = minerals;

  table23 :Array<Itable23> = planetsMoons;

  table24 :Array<Itable24> = musicalBands;

  table25 :Array<Itable25>= citiesMetro;

  table26:Array<Itable26>= sciDiscoveries;

  table27:Array<Itable27> = nationalParks;


  table28:Array<Itable28> = artPaintings

  
  table29:Array<Itable29> = historicalBattles;

  
  table30:Array<Itable30> =awards;

  

  
}