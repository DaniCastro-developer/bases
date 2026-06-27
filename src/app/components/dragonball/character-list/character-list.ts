import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'dragonball-character-list',
  imports: [],
  templateUrl: './character-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})


export class CharacterList {
  name = signal('');
  power = signal(0);

  addCharacter() {
    throw new Error('Method not implemented.');
  }

  deleteCharacter(arg0: any) {
    throw new Error('Method not implemented.');
  }

  characters = input.required<Character[]>()

}
