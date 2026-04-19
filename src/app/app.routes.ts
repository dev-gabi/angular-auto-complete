import { Routes } from '@angular/router';
import { moreResolver } from '../shared/resolvers/more.resolver';
import { RxState } from '@rx-angular/state';
import { IntroductionState } from '../introduction-form/models/introduction-state.model';
import { aboutResolver } from '../shared/resolvers/about.resolver';

export const routes: Routes = [
    { path: 'about', loadComponent: () => import('../about/about.component').then(c => c.AboutComponent), resolve: { content: aboutResolver } },
    {
        path: 'more', loadComponent: () => import('../more-description/more-description.component').then(c => c.MoreDescriptionComponent),
        children: [
            { path: ':id', loadComponent: () => import('../more/more.component').then(c => c.MoreComponent), resolve: { moreData: moreResolver } }
        ]
    },
    {
        path: 'introduction',
        loadComponent: () => import('../introduction-form/introduction-form.component').then(c => c.IntroductionFormComponent),
        providers: [{ provide: RxState, useFactory: () => new RxState<IntroductionState>() }]
    }
];
