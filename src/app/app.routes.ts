import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Categories } from './categories/categories';
import { Services } from './services/services';
import { BusinessesPack } from './businesses-pack/businesses-pack';
import { BussiList } from './bussi-list/bussi-list';
import { MapComponent } from './map-component/map-component';

export const routes: Routes = [
    {
        path:'',
        component:Home
    },
    {
        path:'categories',
        component:Categories
    },
    {
        path:'services',
        component:Services
    },
    {
         path:'businesses',
        component:BusinessesPack,
       
    },
    {
        path:'List',
        component:BussiList
       


    },{
        path:'map',
        component:MapComponent

    }
    

];
