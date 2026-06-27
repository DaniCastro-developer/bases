import { Component, signal, computed } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";



@Component({
    templateUrl: './dragonball.html',
    imports: [CharacterList, CharacterList],
})

export class DragonBall {

    name = signal('');
    power = signal(0);

    characters = signal<Character[]>([
        { id: 1, name: 'Goku', power: 9000 },
    ]);

    addCharacter() {
        if (this.name() === '' || this.power() <= 0) return;

        const newCharacter: Character = {
            id: this.characters().length + 1,
            name: this.name(),
            power: this.power(),
        };

        this.characters.update((list) => [...list, newCharacter]);
        this.resetForm();
    }

    deleteCharacter(id: number) {
        this.characters.update((prev) => {
            return prev.filter(character => character.id !== id);
        });
    }

    resetForm() {
        this.name.set('');
        this.power.set(0);
    }
}