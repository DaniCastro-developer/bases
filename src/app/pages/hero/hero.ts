import { UpperCasePipe } from "@angular/common";
import { Component, computed, signal } from "@angular/core";

@Component({
    templateUrl: './hero.html',
    styleUrl: './hero.css',
    imports: [UpperCasePipe]
})

export class Hero {
    name = signal('Superman');
    age = signal(30);

    heroDescription = computed(() => {
        
        const description = `${ this.name() } - ${ this.age() } years old`;
        return description;
    
    })

    capitalizedName = computed(() => {
        return this.name().toUpperCase();
    })

    // getHeroDescription(){

    //     return `${ this.name() } - ${ this.age() } years old`;
    // }

    changeHero(){
        this.name.set('Batman');
        this.age.set(35);
        return `${ this.name() } - ${ this.age() } years old`;
    }

    resetHero(){
        this.name.set('Superman');
        this.age.set(30);
        return `${ this.name() } - ${ this.age() } years old`;
    }

    chageAge(){
        this.age.set(60);
    }
}