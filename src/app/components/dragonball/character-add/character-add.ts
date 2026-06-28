import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

@Component({
  selector: 'dragonball-character-add',
  imports: [],
  templateUrl: './character-add.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterAdd {
  name = signal('');
  power = signal(0);

  newCharacter = output<Character>();

  addCharacter() {
    if (this.name() === '' || this.power() <= 0) return;

    const newCharacter: Character = {
      id: Math.floor(Math.random() * 10000), // Generate a random ID for demonstration purposes
      name: this.name(),
      power: this.power(),
    };

    this.resetForm();
    this.newCharacter.emit(newCharacter);
  }

  resetForm() {
    this.name.set('');
    this.power.set(0);
  }
}