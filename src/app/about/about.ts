import { Component } from '@angular/core';
import { Cards } from "../cards/cards";

@Component({
  selector: 'app-about',
  imports: [Cards],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  cardData: any[] = [
    {
      id: 1,
      title: "Main Event",
      description: "Whole roasted turkey with cranberry sauce, baked ham with a honey glaze, or in regions like Kerala, a fragrant Tharavu (duck) roast.",
      image: "christmas-thanksgiving-traditional-baked-chicken-260nw-2552028309.webp"
    },
    {
      id: 2,
      title: "Comforting Sides",
      description: "Creamy mashed potatoes, green bean casserole, stuffing, and cranberry sauce.",
      image: "images.jpg"
    },
    {
      id: 3,
      title: "Desserts",
      description: "Rich fruitcakes, Christmas pudding, or mince pies.",
      image: "istockphoto-1184922344-612x612.jpg"
    },
  ]
}
