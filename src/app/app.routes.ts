import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "",
        loadComponent: () =>
            import('./home/home').then(m => m.Home)
    },
    {
        path: "home",
        loadComponent: () =>
            import('./home/home').then(m => m.Home)
    },
        {
            //despues del home ponemos las variables de los parametros de entrada
        path: "home/:nom/:cognoms",
        loadComponent: () =>
            import('./home/home').then(m => m.Home)
    },
        {
        path: "**",
        loadComponent: () =>
            import('./home/home').then(m => m.Home)
    },
];
