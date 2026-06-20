import { Component } from '@angular/core';
import { Iplayer } from './models/players';
import { cricketers } from './const/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  playersArr : Array<Iplayer> = cricketers;
  searchValue : string = ''
  title = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod, consectetur? Asperiores accusamus, sapiente eius dolorem in amet temporibus sit! Suscipit magni ut temporibus, in distinctio minima illo est commodi blanditiis.';

  courseDetails = {
    title : "Mean Stack",
    students : 123,
    rating : 4.5,
    price : 199.9,
    releaseDate : new Date(2025, 1, 26)
  }
}
