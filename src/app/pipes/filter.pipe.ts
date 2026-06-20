import { Pipe, PipeTransform } from '@angular/core';
import { Iplayer } from '../models/players';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(playersArr: Iplayer[], searchValue : string): Iplayer[] {
    console.log(playersArr);
    return playersArr.filter(p=> {
      return p.team.toLowerCase().includes(searchValue)
    })
  }

}
