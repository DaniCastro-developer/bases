import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'dragonball-character-list',
  imports: [],
  templateUrl: './character-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class CharacterList {

  lessCharacter = output<number>();

  deleteCharacter(id: number) {
    this.lessCharacter.emit(id);
  }

  characters = input.required<Character[]>();
  listName = input.required<string>();
}
