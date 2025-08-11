import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { PeopleComponent } from './people/people.component';
import { MatchesComponent } from './matches/matches.component';
import { ChatComponent } from './chat/chat.component';

export const HomeRoutes: Routes = [
    {
        path: '',
        component: HomeComponent,
        children: [
            { path: '', redirectTo: 'people', pathMatch: 'full' },
            {
                path: 'people',
                component: PeopleComponent
            },
            {
                path: 'matches',
                component: MatchesComponent
            },
            {
                path: 'chat',
                component: ChatComponent
            },
        ]
    }
]
