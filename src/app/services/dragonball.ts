import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class DragonBallService {

    characters = signal<Character[]>([
        { id: 1, name: 'Goku', power: 9000 },
        { id: 2, name: 'Vegeta', power: 8500 }
    ]);

    addCharacter(newCharacter: Character) {
        this.characters.update((list) => [...list, newCharacter]);
    }

    deleteCharacter(id: number) {
        this.characters.update((prev) => {
            return prev.filter(character => character.id !== id);
        });
    }
}