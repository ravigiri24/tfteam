import { Injectable } from '@angular/core';
import {
  AlertController,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { RtoOptionsComponent } from './rto-management/rto-options/rto-options.component';
import { NocUpdateComponent } from './rto-management/rto-noc/noc-update/noc-update.component';
import { RtoDetailsFormComponent } from './rto-management/rto-details-form/rto-details-form.component';
import { DocsOptionsComponent } from './rto-management/rto-sold-process/docs-options/docs-options.component';
import { RtoDocsDetailsComponent } from './rto-management/rto-docs-details/rto-docs-details.component';
import { Router } from '@angular/router';
import { CommonOptionsPlatformComponent } from './shared-components/common-options-platform/common-options-platform.component';
import { FinanceDetailsComponent } from './rto-management/rto-docs-details/finance-details/finance-details.component';
import { ShowSalesDetailsComponent } from './finance-department/show-sales-details/show-sales-details.component';
import { TractorSellsDetailsComponent } from './tractor-sells-details/tractor-sells-details.component';
import { RcUpdateComponent } from './shared-components/rc-update/rc-update.component';
import { DeleteTractorComponent } from './shared-components/delete-tractor/delete-tractor.component';
import { TransferToNewArrivalsComponent } from './purchase-management/transfer-to-new-arrivals/transfer-to-new-arrivals.component';
import { ViewTractorDocsStatusRtoComponent } from './rto-management/tractor-doc-status/view-tractor-docs-status-rto/view-tractor-docs-status-rto.component';
import { AddTractorDocsStatusRtoComponent } from './rto-management/tractor-doc-status/add-tractor-docs-status-rto/add-tractor-docs-status-rto.component';
import { SyncTractorWithMaintaninanceComponent } from './shared-components/sync-tractor-with-maintaninance/sync-tractor-with-maintaninance.component';
import { TractorCostingDashboardComponent } from './shared-components/tractor-costing-dashboard/tractor-costing-dashboard.component';
import { TractorPriceFranchiseComponent } from './franchise-operations-department/tractor-price-franchise/tractor-price-franchise.component';
import { ReviewPageComponent } from './customer-management/review-page/review-page.component';
import { ViewCustomerDataComponent } from './customer-management/view-customer-data/view-customer-data.component';
import { EnterTfCodeComponent } from './operational/enter-tf-code/enter-tf-code.component';
import { TractorOptionsViewComponent } from './new-arrivals-management/tractor-options-view/tractor-options-view.component';
import { StartTransportDialogComponent } from './transport-management/start-transport-dialog/start-transport-dialog.component';
import { TransportOptionsComponent } from './transport-management/transport-options/transport-options.component';
import { TfCodeBackDatedComponent } from './operational/tf-code-back-dated/tf-code-back-dated.component';
import { ReceiveTractorImageComponent } from './sales-officer-depart/receive-tractor-image/receive-tractor-image.component';
import { AddEnqiuryComponent } from './sales-officer-depart/add-enqiury/add-enqiury.component';
import { CloseEnquiryComponent } from './sales-officer-depart/close-enquiry/close-enquiry.component';
import { ViewEnquiryComponent } from './sales-officer-depart/view-enquiry/view-enquiry.component';
import { TractorFinanceDetailsComponent } from './tractor-finance-details/tractor-finance-details.component';
import { FinanceOptionsComponent } from './finance-department/finance-options/finance-options.component';
import { SellOptionsComponent } from './sell-department/sell-options/sell-options.component';
import { RequestApproveFormComponent } from './sales-officer-depart/tractor-list-franchise/request-approve-form/request-approve-form.component';
import { ViewMaintainanceExpenseComponent } from './shared-components/view-maintainance-expense/view-maintainance-expense.component';
import { ViewRepairRecordComponent } from './shared-components/view-repair-record/view-repair-record.component';
import { ViewAllImagesTractorwiseComponent } from './shared-components/view-all-images-tractorwise/view-all-images-tractorwise.component';
import { ViewNdpSellPriceComponent } from './shared-components/view-ndp-sell-price/view-ndp-sell-price.component';
import { AddNewFindingsComponent } from './purchase-management/new-findings/add-new-findings/add-new-findings.component';
import { ViewImageComponent } from './purchase-management/view-image/view-image.component';
import { CostEstimationComponent } from './purchase-management/new-findings/cost-estimation/cost-estimation.component';
import { ViewNewFindingDealComponent } from './shared-components/view-new-finding-deal/view-new-finding-deal.component';
import { ActionPopupComponent } from './purchase-management/new-findings/action-popup/action-popup.component';
import { EditPurchaseHistoryComponent } from './new-arrivals-management/edit-purchase-history/edit-purchase-history.component';
import { BookingHistoryComponent } from './shared-components/booking-history/booking-history.component';
import { TransportCostListComponent } from './transport-management/transport-cost-list/transport-cost-list.component';
import { ChangeRepairTypeComponent } from './repair-management/job-list/change-repair-type/change-repair-type.component';
import { AddNewDealComponent } from './purchase-management/new-findings-deals/add-new-deal/add-new-deal.component';
import { NewFindingsComponent } from './purchase-management/new-findings/new-findings.component';
import { DeleteNewFindingsComponent } from './purchase-management/new-findings-deals/delete-new-findings/delete-new-findings.component';
import { RtoRequiredComponent } from './rto-management/rto-required/rto-required.component';
import { PayoutDetailsComponent } from './finance-department/payout-details/payout-details.component';
import { UploadDataFinanceComponent } from './finance-department/finance-dashboard/month-wise-upload-data/upload-data-finance/upload-data-finance.component';
import { TractorCashHistoryComponent } from './finance-department/finance-dashboard/store-wise-cash/tractor-cash-history/tractor-cash-history.component';
import { AllotStoreComponent } from './shared-components/allot-store/allot-store.component';
import { OutwardTransportComponent } from './transport-management/outward-transport/outward-transport.component';
import { OutwardHistoryComponent } from './transport-management/outward-history/outward-history.component';
import { ReceivedCashStoreListComponent } from './shared-components/received-cash-store-list/received-cash-store-list.component';
import { CreatePassKeyComponent } from './shared-components/create-pass-key/create-pass-key.component';
import { EnterPasskeyComponent } from './shared-components/enter-passkey/enter-passkey.component';
@Injectable({
  providedIn: 'root',
})
export class CommonMethodService {
  constructor(
    private modalCtrl: ModalController,
    private router: Router,
    private toastController: ToastController,
    private alertCtrl: AlertController,
  ) {}

  async nocUpdate(tractor: any) {
    let isNoc;
    if (tractor?.isNoc == null) {
      isNoc = null;
    } else if (tractor?.isNoc == 1) {
      isNoc = true;
    } else if (tractor?.isNoc == 0) {
      isNoc = false;
    }
    const modal = await this.modalCtrl.create({
      component: NocUpdateComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
        isNoc: isNoc,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
    async nocRequired(tractor: any) {
    let nocRequired;
    if (tractor?.nocRequired == null) {
      nocRequired = null;
    } else if (tractor?.nocRequired == 1) {
      nocRequired = true;
    } else if (tractor?.nocRequired == 0) {
      nocRequired = false;
    }
    const modal = await this.modalCtrl.create({
      component: RtoRequiredComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
        nocRequired: nocRequired,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  reloadMethod = false;
  async actionEventCall(e: any, obj: any = null) {
    console.log('actionEventCall', e);
    this.reloadMethod = false;
    if (e?.button?.name == 'IS Noc') {
      await this.nocUpdate(e?.tractor);
    } 
     else if (e?.button?.name == 'IS NOC REQUIRED') {
      await this.nocRequired(e?.tractor);
    }
    
    else if (e?.button?.name == 'View Details') {
      await this.viewDetails(e?.tractor, obj);
    } else if (e?.button?.name == 'Add RTO Details') {
      await this.addRTODetails(e?.tractor);
    } else if (e?.button?.name == 'View Details RTO') {
      await this.viewDetailsRtoSales(e?.tractor, obj);
    } else if (e?.button?.name == 'Download Docs') {
      await this.downLoadDocs(e?.tractor, obj);
    } else if (e?.button?.name == 'RTO Expense') {
      this.addRTOExpense(e?.tractor);
    } else if (e?.button?.name == 'Sell Details') {
      await this.addSellDetails(e?.tractor);
    } else if (e?.button?.name == 'Sale Options') {
      obj.buttonArray = obj?.optionsUploadButtonArray;
      await this.commonOptionsPlatform(e?.tractor, obj);
    } else if (e?.button?.name == 'new-arrival-edit') {
      this.newArrivalEdit(e?.tractor, e?.button);
    } else if (e?.button?.name == 'New Arrival Settings') {
      obj.buttonArray = obj?.optionsUploadButtonArray;
      await this.commonOptionsPlatform(e?.tractor, obj);
    } else if (e?.button?.name == 'Transfer TO New Arrivals') {
      await this.transerToNewArrivals(e?.tractor, obj);
    } else if (e?.button?.name == 'Inventory-to-new') {
      this.inventoryToNewArrivals(e?.tractor, e?.button);
    } else if (e?.button?.name == 'RTO Tractor Docs Status') {
      this.viewrtoTractorStatus(e?.tractor);
    } else if (e?.button?.name == 'Edit JOb') {
      this.editJobRepair(e?.tractor);
    } else if (e?.button?.name == 'View Job Detail') {
      this.openRepairDashboard(e?.tractor);
    } else if (e?.button?.name == 'Tractor Dashboard') {
      this.tractorDashboard(e);
    } else if (e?.button?.name == 'Sync Mainatainance') {
      this.syncManitainance(e?.tractor);
    } else if (e?.button?.name == 'Tractor Summary') {
      this.tractorSummaryDetails(e?.tractor);
    } else if (e?.button?.name == 'Tractor NDP') {
      this.tractorNDP(e?.tractor);
    } else if (e?.button?.name == 'Delete Tractor') {
      await this.deleteTractor(e);
    }
    if (e?.button?.name == 'Tractor Price') {
      await this.tractorPriceUpdate(e?.tractor);
    }
    if (e?.button?.name == 'Edit Customer') {
      await this.tractorPriceUpdate(e?.tractor);
    }
    if (e?.button?.name == 'Customer Remark') {
      this.addRemark(e?.customer, e?.button);
    }
    if (e?.button?.name == 'Customer View') {
      this.viewCustomer(e?.customer, e?.button);
    } else if (e?.button?.name == 'Edit Tractors New Arrivals') {
      this.editTractorsNewArrivals(e?.tractor);
    } else if (e?.button?.name == 'Assign TF') {
      await this.assignTF(e?.tractor);
    } else if (e?.button?.name == 'Open Options New Arrivals') {
      await this.openOptionsnewArriwals(e?.tractor);
    } else if (e?.button?.name == 'Add Transport Cost') {
      this.addCostTransport(e?.tractor);
    } else if (e?.button?.name == 'Start Transport') {
      await this.startTranspotation(e?.tractor);
    } else if (e?.button?.name == 'More option Transport') {
      await this.openOptionsTransport(e?.tractor);
    } else if (e?.button?.name == 'BackDate TF Assign') {
      await this.assignBackDateTF(e?.tractor);
    } else if (e?.button?.name == 'Upload Recive Tractor Image') {
      await this.reciveTractorImage(e?.tractor);
    } else if (e?.button?.name == 'Edit Enquiry') {
      await this.editEnquiry(e?.customer);
    } else if (e?.button?.name == 'Close Enquiry') {
      await this.closeEnquiry(e?.customer);
    } else if (e?.button?.name == 'View Enquiry') {
      await this.viewEnquiry(e?.customer);
    }
    if (e?.button?.name == 'Add FinanceDetails') {
      await this.addFinanceDetails(e?.tractor);
    } else if (e?.button?.name == 'Sales Option') {
      await this.salesOption(e?.tractor);
    } else if (e?.button?.name == 'Sales Details') {
      await this.salesDetails(e?.tractor);
    } else if (e?.button?.name == 'Sale Options Sold') {
      await this.salesOptionSold(e?.tractor);
    } else if (e?.button?.name == 'Approval Request') {
      await this.reuestForApporoval(e);
    } else if (e?.button?.name == 'View Refurbish Details') {
      this.refurbishDetails(e?.tractor);
    }
    if (e?.button?.name == 'View Tractor All Images') {
      this.getTractorAllImages(e?.tractor);
    }
    if (e?.button?.name == 'Finding Edit') {
      await this.updateNewFinfing(e?.tractor);
    }
    if (e?.button?.name == 'Upload New FInding Image') {
      await this.uploadNewFindingImage(e?.tractor);
    }
    if (e?.button?.name == 'New Finding Cost Estimation') {
      await this.costEstimationList(e?.tractor);
    }
    if (e?.button?.name == 'View New Finding Deals') {
      await this.viewNewFindingDetails(e?.tractor);
    }
    if (e?.button?.name == 'New Finding Action') {
      await this.actionPopupNewFinding(e?.tractor);
    }
       if (e?.button?.name == 'Tractor Purchase History') {
      await this.purchaseHistory(e);
    }if(e?.button?.name == 'Booking Tractor'){
      this.bookingMethod(e)
    }
    if(e?.button?.name == 'View Booked Details'){
      this.bookingViewMethod(e)
    }
    if(e?.button?.name == 'Change Repair Type'){
    await  this.changeRepairType(e?.tractor)
    }
        if (e?.button?.name == 'New Finding Deals Edit') {
      await this.updateNewFinfingDeals(e?.tractor);
    }
        if (e?.button?.name == 'Deals Tractor List') {
      await this.dealsTractorList(e?.tractor);
    }
      if (e?.button?.name == 'Payout Details') {
        
      await this.payoutDetails(e?.tractor);
    }
    
    else if (e?.button?.name == 'Delete New Findings') {
      await this.deleteNewFindings(e);
    }
     else if (e?.button?.name == 'upload Finance Data') {


      await this.uploadFinaceData(e?.tractor);
    }
     else if (e?.button?.name == 'Tractor Docs') {
      this.tractorDocumentsDetails(e?.tractor);
 }
   else if (e?.button?.name == 'Cash History') {
      this.cashHistory(e?.tractor);
 }
   else if (e?.button?.name == 'Allot Store') {
    await  this.allotStore(e?.tractor);
 }
 else if (e?.button?.name == 'Start Outward') {
    await  this.OutwardTransportComponent(e?.tractor);
 }
  else if (e?.button?.action === 'ReceivedCash' || e?.button?.name === 'Received Cash') {
    await this.receivedCash(e.tractor);
 }
    else if (e?.button?.name === 'Create Pass Key') {
      await this.createPassKey();
    }
    else if (e?.button?.name === 'Enter Pass Key') {
      await this.enterPassKey();
    }
 

  }
  async OutwardTransportComponent(tractorDetails:any, readOnly = false) {
    this.reloadMethod=false
    const modal = await this.modalCtrl.create({
      component: OutwardHistoryComponent,

      cssClass: 'custom-modal',
      componentProps: {
        tractorDetails: tractorDetails,
       
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
  
      this.reloadMethod = true;
    }
  }
  async allotStore(tractorDetails:any) {
    const modal = await this.modalCtrl.create({
      component: AllotStoreComponent,

      cssClass: 'custom-modal',
      componentProps: {
        tractorDetails: tractorDetails,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data?.dataEnterd) {
      // this.tractorDetails.dealerPrice = data?.dealerPrice;
      // this.tractorDetails.isSoldToDealer = true;
      // this.tractorDetails.tractordetailadmin.wareHouseLocation =
      //   data?.wareHouseLocation;
      this.reloadMethod = true;
    }
  }
  async addRemark(customer: any = null, button: any = null) {
    let showScheduleRamrk = true;
    if (button?.showScheduleRamrk == false) {
      showScheduleRamrk = false;
    }
    const modal = await this.modalCtrl.create({
      component: ReviewPageComponent,
      componentProps: {
        customer: customer,
        showScheduleRamrk: showScheduleRamrk,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
  }
  async viewCustomer(customer: any = null, button: any) {
    let showActionsButton = true;
    if (button?.showActionsButton == false) {
      showActionsButton = false;
    }
    const modal = await this.modalCtrl.create({
      component: ViewCustomerDataComponent,
      componentProps: {
        customerSelected: customer,
        showActionsButton: showActionsButton,
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
  }
  async tractorSummaryDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TractorCostingDashboardComponent,
      componentProps: {
        tractor_id: tractor?.id,
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    //   this.router.navigate(['/admin-block/view-costing-dashboard', tractor?.id]);
  }
    async tractorDocumentsDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TractorCostingDashboardComponent,
      componentProps: {
        tractor_id: tractor?.id,
        showOnlyDoc:true
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    //   this.router.navigate(['/admin-block/view-costing-dashboard', tractor?.id]);
  }
  async tractorNDP(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: ViewNdpSellPriceComponent,
      componentProps: {
        tractor_id: tractor?.id,
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    //   this.router.navigate(['/admin-block/view-costing-dashboard', tractor?.id]);
  }
  tractorDashboard(e: any) {
    this.router.navigate([
      '/operational/view-dashboard',
      e?.tractor?.id,
      e?.button?.srcPage,
    ]);
  }
  async syncManitainance(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: SyncTractorWithMaintaninanceComponent,
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();
  }
  editJobRepair(job: any) {
    this.router.navigate([
      '/repair-management/update-job',
      job?.id,
      '/repair-management/job-list',
    ]);
  }
  openRepairDashboard(job: any) {
    const randomNumber = Math.floor(100000 + Math.random() * 900000);
    this.router.navigate([
      '/repair-management/repair-dashboard',
      job?.id,
      '/repair-management/job-list',randomNumber
    ]);
  }
  async transerToNewArrivals(tractor: any, button: any) {
    const modal = await this.modalCtrl.create({
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      component: TransferToNewArrivalsComponent,
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  inventoryToNewArrivals(tractor: any, button: any) {
    tractor.tractor_status = 'NEW_ARRIVAL';
    this.router.navigate([button?.goToPage, tractor?.rowCode, button?.srcPage]);
  }
  newArrivalEdit(tractor: any, button: any) {
    this.router.navigate([button?.goToPage, tractor?.rowCode, button?.srcPage]);
  }
  async functionCall(obj: any) {
    this.reloadMethod = false;
    if (obj?.funcName == 'seeFinanceDetails') {
      await this.seeFinanceDetails(obj);
    } else if (obj?.funcName == 'rcUpdate') {
      await this.rcUpdate(obj);
    }
    if (obj?.funcName == 'deleteTractor') {
      await this.deleteTractor(obj);
    }
  }
  async seeSellDetails(obj: any) {
    const modal = await this.modalCtrl.create({
      component: ShowSalesDetailsComponent,
      componentProps: {
        tractor: obj?.tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
  }
  async deleteTractor(obj: any) {
    const modal = await this.modalCtrl.create({
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      component: DeleteTractorComponent,
      componentProps: {
        tractor: obj?.tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  async rcUpdate(obj: any) {
    this.carryData=null
    if (obj?.tractor?.rtoDetailsIdDetails) {
      let isrtoDone;
      if (obj?.tractor?.rtoDetailsIdDetails?.isrtoDone == null) {
        isrtoDone = null;
      } else if (obj?.tractor?.rtoDetailsIdDetails?.isrtoDone == 1) {
        isrtoDone = true;
      } else if (obj?.tractor?.rtoDetailsIdDetails?.isrtoDone == 0) {
        isrtoDone = false;
      }
      const modal = await this.modalCtrl.create({
        breakpoints: [0, 0.4, 1],
        initialBreakpoint: 0.4,
        cssClass: 'custom-modal',
        component: RcUpdateComponent,
        componentProps: {
          tractor: obj?.tractor,
          isrtoDone: isrtoDone,
        },
      });
      await modal.present();
      const { data, role } = await modal.onWillDismiss();
      if (data) {
        this.carryData=data
    //    this.reloadMethod = true;
      }
    } else {
      this.presentToast('Please Fill RTO Details First');
    }
  }
  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: msg,
      duration: 1500,
      position: 'bottom',
    });

    await toast.present();
  }

  async seeFinanceDetails(obj: any) {
    const modal = await this.modalCtrl.create({
      component: FinanceDetailsComponent,
      componentProps: {
        tractor: obj.tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
  }
  async addRTOExpense(tractor: any) {
    this.router.navigate(['/rto-department/add-rto-cost', tractor?.id]);
  }
  carryData:any
  async addRTODetails(tractor: any) {
    this.carryData=null;
    const modal = await this.modalCtrl.create({
      component: RtoDetailsFormComponent,
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);

    if (data) {
      this.carryData=data
   //   this.reloadMethod = true;
    }
  }
  async viewDetailsRtoSales(tractor: any, obj: any) {
    const modal = await this.modalCtrl.create({
      component: CommonOptionsPlatformComponent,

      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
        optionsArray: obj?.optionsUploadButtonArray,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  async downLoadDocs(tractor: any, obj: any) {
    const modal = await this.modalCtrl.create({
      component: CommonOptionsPlatformComponent,

      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
        optionsArray: obj?.optionsArray,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      //   this.callListApi();
    }
  }
  async viewDetails(tractor: any, obj: any) {
    const modal = await this.modalCtrl.create({
      component: CommonOptionsPlatformComponent,

      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
        optionsArray: obj?.optionsUploadButtonArray,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.modalCtrl.dismiss(true);
      //this.callListApi();
    }
  }
  async addSellDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TractorSellsDetailsComponent,
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    //if (role === 'confirm') {

    //}
  }

  async commonOptionsPlatform(tractor: any, obj: any) {
    const modal = await this.modalCtrl.create({
      component: CommonOptionsPlatformComponent,

      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
        optionsArray: obj?.buttonArray,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  async viewrtoTractorStatus(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: ViewTractorDocsStatusRtoComponent,
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);

    if (data) {
      this.reloadMethod = true;
    }
  }
  async tractorPriceUpdate(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TractorPriceFranchiseComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.7,
      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  editTractorsNewArrivals(tractor: any) {
    this.router.navigate([
      '/purchase-management/edit-newarrivals',
      tractor?.rowCode,
      '/purchase-management/new-arrivals',
    ]);
  }
  async assignTF(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: EnterTfCodeComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data?.isActioned) {
      this.reloadMethod = true;
    }
  }
  async openOptionsnewArriwals(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TractorOptionsViewComponent,
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data?.isDeleted || data?.isForworded) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
  // addCostTransport(tractor: any) {
  //   this.router.navigate(['/transport-department/add-cost', tractor?.id]);
  // }
    async addCostTransport(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TransportCostListComponent,
      componentProps: {
          tarctor_id: tractor?.id,
      },
           cssClass: 'custom-modal',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);

    if (role === 'confirm') {
      this.reloadMethod = true;
    }
  }
  async startTranspotation(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: StartTransportDialogComponent,
      componentProps: {
        tractorDetails: tractor,
      },
           cssClass: 'custom-modal',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);

    if (role === 'confirm') {
      this.reloadMethod = true;
    }
  }
  async openOptionsTransport(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TransportOptionsComponent,
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data?.isDeleted || data?.isForworded || data?.isReached) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
  async assignBackDateTF(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TfCodeBackDatedComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
  async reciveTractorImage(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: ReceiveTractorImageComponent,

      cssClass: 'midium-model',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.modalCtrl.dismiss(true);
      //this.callListApi();
    }
  }
  async editEnquiry(e: any) {
    const modal = await this.modalCtrl.create({
      component: AddEnqiuryComponent,

      cssClass: 'midium-model',
      componentProps: {
        enquiry: e,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
      //this.callListApi();
    }
  }
  async closeEnquiry(e: any) {
    const modal = await this.modalCtrl.create({
      component: CloseEnquiryComponent,

      cssClass: 'midium-model',
      componentProps: {
        enquiry: e,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
      //this.callListApi();
    }
  }
  async viewEnquiry(e: any) {
    const modal = await this.modalCtrl.create({
      component: ViewEnquiryComponent,

      cssClass: 'midium-model',
      componentProps: {
        enquiry: e,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
      //this.callListApi();
    }
  }
  async addFinanceDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: TractorFinanceDetailsComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }
  async salesOption(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: FinanceOptionsComponent,
      cssClass: 'small-model',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }
  async salesDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: ShowSalesDetailsComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }
  async salesOptionSold(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: SellOptionsComponent,
      //  cssClass: 'midium-model',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    //if (role === 'confirm') {

    //}
  }

  async reuestForApporoval(obj: any) {
    const modal = await this.modalCtrl.create({
      component: RequestApproveFormComponent,
      componentProps: {
        tractor: obj?.tractor,
        selectedStore: obj?.selectedStore,
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();

    if (data) {
      this.reloadMethod = true;
    }
  }
  async refurbishDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: ViewRepairRecordComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    //if (role === 'confirm') {

    //}
  }
  async getTractorAllImages(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: ViewAllImagesTractorwiseComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }

  async updateNewFinfing(dataUpdate: any = null) {
    const modal = await this.modalCtrl.create({
      component: AddNewFindingsComponent,
      cssClass: 'modal-dark-backdrop',
      componentProps: {
        data: dataUpdate,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
  async uploadNewFindingImage(dataUpdate: any = null) {
    const modal = await this.modalCtrl.create({
      component: ViewImageComponent,
      cssClass: 'modal-xl',
      componentProps: {
        tractor: dataUpdate,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
  async costEstimationList(tractor: any = null) {
    const modal = await this.modalCtrl.create({
      component: CostEstimationComponent,
      componentProps: {
        tarctor_id: tractor?.id,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
  async viewNewFindingDetails(tractor: any = null) {
    const modal = await this.modalCtrl.create({
      component: ViewNewFindingDealComponent,
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
  async actionPopupNewFinding(tractor: any = null) {
    const modal = await this.modalCtrl.create({
      component: ActionPopupComponent,
      componentProps: {
        tractor: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
 async purchaseHistory(obj: any = null) {
     const modal = await this.modalCtrl.create({
      component: EditPurchaseHistoryComponent,
      componentProps: {
        obj: obj,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
 }
  async bookingMethod(e: any = null) {
     const modal = await this.modalCtrl.create({
      component: BookingHistoryComponent,
      componentProps: {
        tractor: e?.tractor,
        button: e?.button,
      },
        cssClass: 'custom-modal',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
 }
   async changeRepairType(job: any) {

    const modal = await this.modalCtrl.create({
      component: ChangeRepairTypeComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        job: job,
       
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
    async updateNewFinfingDeals(dataUpdate: any = null) {
    const modal = await this.modalCtrl.create({
      component: AddNewDealComponent,
      componentProps: {
        data: dataUpdate,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
  }
   async dealsTractorList(deal: any = null){
       const modal = await this.modalCtrl.create({
      component: NewFindingsComponent,
      cssClass: 'midium-model',
      componentProps: {
        deal: deal,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
   }
     async deleteNewFindings(obj: any) {
    const modal = await this.modalCtrl.create({
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      component: DeleteNewFindingsComponent,
      componentProps: {
        tractor: obj?.tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.reloadMethod = true;
    }
  }
    async bookingViewMethod(e: any = null) {
     const modal = await this.modalCtrl.create({
      component: BookingHistoryComponent,
      componentProps: {
        tractor: e?.tractor,
        button: e?.button,
     showAction:false
      },
        cssClass: 'custom-modal',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
    if (role === 'confirm') {
    }
 }
   async payoutDetails(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: PayoutDetailsComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }
   async uploadFinaceData(tractor: any) {
    const modal = await this.modalCtrl.create({
      component: UploadDataFinanceComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }
 async cashHistory(tractor:any){

      const modal = await this.modalCtrl.create({
      component: TractorCashHistoryComponent,
      cssClass: 'midium-model',
      componentProps: {
        tractorDetails: tractor,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);
    if (data) {
      this.reloadMethod = true;
    }
  }
  async createPassKey() {
    const modal = await this.modalCtrl.create({
      component: CreatePassKeyComponent,
      cssClass: 'custom-modal',
      backdropDismiss: false,
    });
    await modal.present();
    await modal.onWillDismiss();
  }

  async enterPassKey(): Promise<boolean> {
    const modal = await this.modalCtrl.create({
      component: EnterPasskeyComponent,
      cssClass: 'custom-modal',
      backdropDismiss: false,
    });
    const dismissed = modal.onDidDismiss();
    await modal.present();
    const { role } = await dismissed;
    if (role === 'create-pass-key') {
      await this.createPassKey();
    }
    return role === 'confirm';
  }

  async receivedCash(tractorDetails: ReceivedCashStoreListComponent['tractorDetails']) {
    this.reloadMethod = false;
    const modal = await this.modalCtrl.create({
      component: ReceivedCashStoreListComponent,
      cssClass: 'custom-modal',
      componentProps: { tractorDetails },
      backdropDismiss: false,
    });
    await modal.present();
    const { role } = await modal.onDidDismiss();
    this.reloadMethod = role === 'confirm';
  }
}
