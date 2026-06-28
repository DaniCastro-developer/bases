import { Component, inject, signal } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";
import { DragonBallService } from "../../services/dragonball";

@Component({
    templateUrl: './dragonball-super.html',
    imports: [CharacterList, CharacterAdd]
})

export class DragonBallSuper {

    public dragonballService = inject(DragonBallService);
}