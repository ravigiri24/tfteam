

import { NewArrivalsManagementComponent } from '../new-arrivals-management/new-arrivals-management.component';
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { UserManagementComponent } from '../user-management/user-management.component';
import { TmAccountComponent } from './tm-account.component';
import { TmAccountDashboardComponent } from './tm-account-dashboard/tm-account-dashboard.component';
import { TmAccountTractorListComponent } from './tm-account-tractor-list/tm-account-tractor-list.component';
const routes: Routes = [
  {
    path: "", component: TmAccountComponent,
    children: [

   
       { path: 'user-management', component: UserManagementComponent},
       { path: 'tm-account-dashboard', component: TmAccountDashboardComponent},
       { path: 'tm-account-tractor-list', component: TmAccountTractorListComponent},
    //    { path: 'tarritory-manager-tractor-list', component: TarritoryManagerTractorListComponent},
    //   { path: 'tarritory-manager-approval-list', component: TarritoryManagerApprovalListComponent},

  
   
    ],

  }
  

  ];
  @NgModule({
    imports:[RouterModule.forChild(routes)],
    exports: [RouterModule]
  })

    export class TmAccountRoutingModule {}