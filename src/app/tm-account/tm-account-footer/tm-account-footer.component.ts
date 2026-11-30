import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-tm-account-footer',
  templateUrl: './tm-account-footer.component.html',
  styleUrls: ['./tm-account-footer.component.scss'],
})
export class TmAccountFooterComponent  implements OnInit {
 constructor(private router: Router) { }
  // Code  update by pinku
  // selectedTab: string = 'NOC'; // Default selected tab

  activeTabsColor = "fourthColor";

  ngOnInit() {

  }

 
  selectedTab: any = 'Enquiry';

  goToPage(tab: any) {
    this.selectedTab = tab

        if(tab == 'TM_TractorList') {
      this.activeTabsColor = "fourthColor";
      this.router.navigate(['/tm-account/tm-account-tractor-list']);
    }
      if(tab == 'TM_DASHBOARD') {
      this.activeTabsColor = "firstColor";
      this.router.navigate(['/tm-account/tm-account-dashboard']);
    }
   else if (tab == 'User') {
      this.activeTabsColor = "thirdColor";
      this.router.navigate(['/tm-account/user-management']);
    }
    
  
  }

}
