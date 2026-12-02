


  import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouteReuseStrategy } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { HttpClientModule } from '@angular/common/http';


import { SharedModule } from '../shared-components/shared.module';

import { FilterPipeModule } from 'ngx-filter-pipe';

// import { SocialSharing } from '@ionic-native/social-sharing/ngx';
import { PDFGenerator } from '@ionic-native/pdf-generator/ngx';
import { InAppBrowser } from '@ionic-native/in-app-browser/ngx';
import { TmAccountComponent } from './tm-account.component';
import { TmAccountRoutingModule } from './tm-account.routing.module';
import { TmAccountFooterComponent } from './tm-account-footer/tm-account-footer.component';
import { TmAccountDashboardComponent } from './tm-account-dashboard/tm-account-dashboard.component';
import { TmAccountTractorListComponent } from './tm-account-tractor-list/tm-account-tractor-list.component';
import { ReceivingCashComponent } from './tm-account-tractor-list/receiving-cash/receiving-cash.component';
@NgModule({
  declarations: [
TmAccountComponent,
TmAccountFooterComponent,
TmAccountDashboardComponent,
TmAccountTractorListComponent,
ReceivingCashComponent

    
  ],
  imports: [
  
    CommonModule,
    IonicModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    SharedModule,
    FilterPipeModule,
    TmAccountRoutingModule
    
    
    
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy },PDFGenerator,InAppBrowser],
})
  export class TmAccountModule {}
