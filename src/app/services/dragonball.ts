import { effect, Injectable, signal } from "@angular/core";

function loadCharactersFromLocalStorage(): Character[] {
    const charactersJson = localStorage.getItem('characters');
    return charactersJson ? JSON.parse(charactersJson) : [];
}

@Injectable({
    providedIn: 'root'
})
export class DragonBallService {

    characters = signal<Character[]>(loadCharactersFromLocalStorage());

    saveToLocalStorage = effect(() => {
        localStorage.setItem('characters', JSON.stringify(this.characters()));
    });

    addCharacter(newCharacter: Character) {
        this.characters.update((list) => [...list, newCharacter]);
    }

    deleteCharacter(id: number) {
        this.characters.update((prev) => {
            return prev.filter(character => character.id !== id);
        });
    }
}