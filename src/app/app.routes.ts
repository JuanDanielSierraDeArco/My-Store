import { Routes } from '@angular/router';

import { List } from './domains/products/pages/list/list'
import { list } from 'postcss';

export const routes: Routes = [
    {
        path: '',
        component: List
    }
];
