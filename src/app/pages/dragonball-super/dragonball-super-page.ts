import { Component, inject } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list.component';
import { CharacterAdd } from '../../components/dragonball/character-add/character-add';
import { DragonballService } from '../../services/dragonball.service';

@Component({
    templateUrl: './dragonball-super-page.html',
    selector: 'dragonball-super',
    imports: [CharacterListComponent, CharacterAdd]
})

export class DragonballSuperPage {
    public dragonballService = inject(DragonballService);
}