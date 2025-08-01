import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character';

const loadFromLocalStorage = (): Character[] => {
    const charracters = localStorage.getItem('characters');
    return charracters ? JSON.parse(charracters) : [];
};

@Injectable({providedIn: 'root'})
export class DragonballService {

    characters = signal<Character[]>(loadFromLocalStorage());

    saveToLocalStorage = effect(() => {
        localStorage.setItem('characters', JSON.stringify(this.characters()));
    })

    addCharacter(character: Character) {
        this.characters.update((list) => [... list, character])
    }
}