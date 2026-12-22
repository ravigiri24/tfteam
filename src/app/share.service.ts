import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { ToastController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { BehaviorSubject, Observable } from 'rxjs';
import { CreatePassKeyComponent } from './shared-components/create-pass-key/create-pass-key.component';
import { EnterPasskeyComponent } from './shared-components/enter-passkey/enter-passkey.component';
import {
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
} from '@angular/forms';
@Injectable({
  providedIn: 'root',
})
export class ShareService {
    public changeRepairFooter = new BehaviorSubject<any>(null);

    openJobType=false
  // Observable to subscribe
  changeRepairFooterAction$: Observable<any> = this.changeRepairFooter.asObservable();
  activeCurrent: any = null;
  showFooter = true;
  totalCount:any=0
  calculationYear=2025

  selectedRepairTab='SERVICE'
  constructor(
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastController: ToastController,
    private alertController: AlertController,
    private fb: FormBuilder,
    private modalCtrl:ModalController
  ) {}
  set_staff_detail_session(data: any) {
    localStorage.setItem('userDetails', JSON.stringify(data));
  }
  checkStoreOnlyAccess() {
    let staffDetails: any = this.get_staff();

    let staffDetailsDetail = JSON.parse(staffDetails);
    if (staffDetailsDetail?.isStoreOnlyAccess) {
      return true;
    } else {
      return false;
    }
  }
  clearSession() {
    //  localStorage.removeItem('currentGame');
    localStorage.clear();
  }
  showFooterAction(e: any) {
    this.showFooter = e;
  }
  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'A Short Title Is Best',
      subHeader: 'A Sub Header Is Optional',
      message: 'A message should be a short, complete sentence.',
      buttons: ['Action'],
    });

    await alert.present();
  }
  set_sales_officer_store(store: any) {
    localStorage.setItem('selected_store_so', store);
  }
  get_sales_officer_store() {
    return localStorage.getItem('selected_store_so') || null;
  }
  set_sales_officer_storeList(store: any) {
    localStorage.setItem('list_store_so', store);
  }
  get_sales_officer_storeList() {
    return localStorage.getItem('list_store_so') || null;
  }
  checkStaffTypeForLeadManagement(staffDetails: any) {
    if (
      staffDetails?.staff_role == 'SALES_HEAD' ||
      staffDetails?.staff_role == 'TERRITORY_MANAGER'
    ) {
      return true;
    } else {
      return false;
    }
  }
  setStoreSalesOfficer() {
    let selectedStore: any = this.get_sales_officer_store();
    let store = JSON.parse(selectedStore);
    let user: any = this.get_staff();
    let userde = JSON.parse(user);
    userde.storeId = store?.store_id;

    this.set_staff_detail_session(userde);
  }
  setRolesForSalesOfficer(staff_role: any) {
    // let user: any = this.get_staff();
    // let userde = JSON.parse(user);

    // userde.defaultRole = 'SALES_OFFICER';
    // userde.defaultRole = 'SALES_OFFICER';
    // userde.isMultiRole = 1;
    // if (!userde.currentRole) {
    //   userde.currentRole = 'SALES_OFFICER';
    // }
    // userde.isStoreOnlyAccess = true;
    // let storeList = this.get_sales_officer_storeList();
    // if (storeList != null) {
    //   userde.allotedStore = JSON.parse(storeList);
    // }

    // userde.multiroles = JSON.stringify([
    //   'SALES_OFFICER',
    //   'LEAD_MANAGEMENT',
    //   'SELL_DEPARTMENT',
    //   'FINANCE_DEPARTMENT',
    // ]);

    // this.set_staff_detail_session(userde);

    let user: any = this.get_staff();
    let userde = JSON.parse(user);

    userde.defaultRole = staff_role;
    userde.defaultRole = staff_role;
    userde.isMultiRole = 1;
    if (!userde.currentRole) {
      userde.currentRole = staff_role;
    }
    userde.isStoreOnlyAccess = true;
    let storeList = this.get_sales_officer_storeList();
    if (storeList != null) {
      userde.allotedStore = JSON.parse(storeList);
    }

    userde.multiroles = JSON.stringify([
      staff_role,
      'LEAD_MANAGEMENT',
      'SELL_DEPARTMENT',
      'FINANCE_DEPARTMENT',
    ]);

    this.set_staff_detail_session(userde);
  }
  setRolesFortMAccount(staff_role: any) {
   
    let user: any = this.get_staff();
    let userde = JSON.parse(user);

    userde.defaultRole = staff_role;
    userde.defaultRole = staff_role;
    userde.isMultiRole = 1;
    if (!userde.currentRole) {
      userde.currentRole = staff_role;
    }
    userde.isStoreOnlyAccess = true;
    let storeList = this.get_sales_officer_storeList();
    if (storeList != null) {
      userde.allotedStore = JSON.parse(storeList);
    }

    userde.multiroles = JSON.stringify([
      staff_role,
      'LEAD_MANAGEMENT',
      'SELL_DEPARTMENT',
      'FINANCE_DEPARTMENT',
      'TM_ACCOUNT'


    ]);

    this.set_staff_detail_session(userde);
  }
  get_staff() {
    return localStorage.getItem('userDetails') || null;
  }
  async presentToast(msg: any, position: 'top' | 'bottom' = 'bottom') {
    const toast = await this.toastController.create({
      message: msg,
      duration: 1500,
      position,
    });

    await toast.present();
  }
  isModalOpen = false;
  getStaffObj() {
    let getStaffDetail: any = this.get_staff();
    let getStaff: any = JSON.parse(getStaffDetail);
    let obj = {
      operate: getStaff?.staffCode,
    };
    return obj;
  }
  getNotificationObj(
    title: any,
    description: any,
    selectedStore: any,
    type: any,
  ) {
    let getStaffDetail: any = this.get_staff();
    let getStaff: any = JSON.parse(getStaffDetail);
    return {
      operate: getStaff?.staffCode,
      action_id: getStaff?.id,
      title: title,
      description: description,
      type: type,
      storeId: selectedStore,
    };
  }
//   getAuthorizationSession() {
//   const session = localStorage.getItem('authorizationSession');

//   return session ? JSON.parse(session) : null;
// }

getAuthorizationSession() {
  const session = localStorage.getItem('authorizationSession');

  return session ? JSON.parse(session)?.session_key ?? null : null;
}
  getStaffCOde(name: any) {
    let rand = Math.floor(10000 + Math.random() * 90000);
    let uniqueNum = Date.now();

    return rand + name + uniqueNum + '@tractorFactory.in';
  }
  filterByBrand(list: any = [], selectedBrand: any = []) {
    let tractorList: any = [];
    list?.forEach((f: any) => {
      let checkBrand = selectedBrand?.filter(
        (brand: any) => brand.id == f?.brandID,
      );
      if (checkBrand?.length) {
        tractorList.push(f);
      }
    });
    return tractorList;
  }

   filterByBrandFindings(list: any = [], selectedBrand: any = []) {
    let tractorList: any = [];
    list?.forEach((f: any) => {
      let checkBrand = selectedBrand?.filter(
        (brand: any) => brand.id == f?.brand_id,
      );
      if (checkBrand?.length) {
        tractorList.push(f);
      }
    });
    return tractorList;
  }
  filterByPrice(list: any = [], lower: any, upper: any) {
    let tractorList: any = [];
    tractorList = list?.filter(
      (li: any) =>
       Number(li.price) >= Number(lower) && Number(li.price <= upper),
    );

    return tractorList;
  }
  // filterByManuYear(list: any = [], yearChecked: any) {
  //   let tractorList: any = [];
  //   let year = 1960;
  //   if (yearChecked == 'ALL') {
  //     year = 1960;
  //   } else if (yearChecked == '2020 & Above') {
  //     year = 2020;
  //   } else if (yearChecked == '2018 & Above') {
  //     year = 2018;
  //   } else if (yearChecked == '2014 & Above') {
  //     year = 2014;
  //   } else if (yearChecked == '2010 & Above') {
  //     year = 2010;
  //   }

  //   tractorList = list?.filter(
  //     (li: any) => Number(li.yearOfManufactoring) >= year
  //   );

  //   return tractorList;
  // }
  filterByManuYear(list: any = [], yearChecked: any) {
    let tractorList: any = [];
    let year = 1960;
    let yearEnd = 2050;
    if (yearChecked == 'ALL') {
      year = 1960;
    } else if (yearChecked == '2021 & Above') {
      year = 2021;
    } else if (yearChecked == '2018-2020') {
      year = 2018;
      yearEnd = 2020;
    } else if (yearChecked == '2014-2017') {
      year = 2014;
      yearEnd = 2017;
    } else if (yearChecked == '2010-2013') {
      year = 2010;
      yearEnd = 2013;
    } else if (yearChecked == '2000-2009') {
      year = 2000;
      yearEnd = 2009;
    }

    tractorList = list?.filter(
      (li: any) =>
        Number(li.yearOfManufactoring) >= year &&
        Number(li.yearOfManufactoring) <= yearEnd,
    );

    return tractorList;
  }
  //   filterByWheelDrive(list: any = [], wheeldrive: any) {
  //   let tractorList: any = [];
  //   let year = 1960;
  //   if (yearChecked == 'ALL') {
  //     year = 1960;
  //   } else if (yearChecked == '2020 & Above') {
  //     year = 2020;
  //   } else if (yearChecked == '2018 & Above') {
  //     year = 2018;
  //   } else if (yearChecked == '2014 & Above') {
  //     year = 2014;
  //   } else if (yearChecked == '2010 & Above') {
  //     year = 2010;
  //   }

  //   tractorList = list?.filter(
  //     (li: any) => Number(li.yearOfManufactoring) >= year
  //   );

  //   return tractorList;
  // }
  getListObj(
    src: any,
    isImage: any = false,
    images: any = [],
    all: any,
    keys: any = [],
  ) {
    let getStaffDetail: any = this.get_staff();
    let getStaff: any = JSON.parse(getStaffDetail);
    let obj = {
      src: src,
      operate: getStaff?.staffCode,
      isImage: isImage,
      images: images,
      all: all,
      keys: keys,
    };
    return obj;
  }
  getDataByIdObj(src: any, key: any = 'id', value: any) {
    let getStaffDetail: any = this.get_staff();
    let getStaff: any = JSON.parse(getStaffDetail);
    let obj = {
      src: src,
      operate: getStaff?.staffCode,
      value: value,
      key: key,
    };
    return obj;
  }
  setByDefaultSalesHeadClone(staffDetails: any) {
    if (
      staffDetails?.stateHeadCloneId == null ||
      staffDetails?.stateHeadCloneId == undefined
    ) {
      if (staffDetails?.isCloneToSalesHead == 1) {
        let sales_heads_id = JSON.parse(staffDetails?.sales_heads_id);
        this.setDefaulStateStaffClone(sales_heads_id[0]);
      }
    }
  }
  setDefaulStateStaffClone(staff_id: any) {
    let user: any = this.get_staff();
    let userde = JSON.parse(user);
    userde.stateHeadCloneId = staff_id;

    this.set_staff_detail_session(userde);
  }
  getStaffCloneId(staffDetails: any) {
    if (staffDetails?.isCloneToSalesHead == 1) {
      return staffDetails?.stateHeadCloneId;
    } else {
      return staffDetails?.id;
    }
  }
  spinner = {
    dismiss: (param: any = 'active_seven') => {
      this.activeCurrent = `active_page ${param}`; // active_one to active_seven
      setTimeout(() => {
        this.globalLoading = false;
      }, 0);

      // You can put your logic here (e.g., hiding loader UI)
    },
  };
  getImagesToShow(tractor: any) {
    let imagesToShow = tractor?.rawImages?.filter(
      (img: any) =>
        img?.imageGroup == 'BEFORE_SERVICE' ||
        img?.imageGroup == 'AFTER_SERVICE'  ,
    );

    tractor.imagesToShow = imagesToShow;
    tractor.imageslength = imagesToShow?.length;
  }
  getImagesToShowPut(tractor: any) {
    let imagesToShow = tractor?.rawImages?.filter(
      (img: any) =>
        img?.imageGroup == 'BEFORE_SERVICE' ||
        img?.imageGroup == 'AFTER_SERVICE',
    );

    tractor.imagesInTractor = imagesToShow;
    tractor.imagesInTractorLength = imagesToShow?.length;
  }
  globalLoading = false;
  async showLoading(message: any, duration: any = 7000) {
    this.activeCurrent = null;
    // this.spinner = await this.loadingCtrl.create({
    //   message: message,
    //   duration: duration,
    // });
    //    this.spinner.present();

    this.globalLoading = true;
    setTimeout(() => {
      this.globalLoading = false;
    }, duration);
  }

  putAllInWareHouse(warehouseList: any) {
    warehouseList.unshift({ id: 'ALL', name: 'All' });
  }
  putUnAssignedInWareHouse(warehouseList: any) {
    warehouseList.unshift({ id: 'UNASSIGNED', name: 'Unassigned' });
  }
  putMappedValue(alltractorList: any, allTractorsSrcList: any) {
    alltractorList?.forEach((trac: any) => {
      if (trac?.repairMappedData?.length > 0) {
        trac.isMapped = true;
      } else {
        trac.isMapped = false;
      }
    });
    allTractorsSrcList?.forEach((trac: any) => {
      if (trac?.repairMappedData?.length > 0) {
        trac.isMapped = true;
      } else {
        trac.isMapped = false;
      }
    });
  }
  traceTractorPosition(alltractorList: any, allTractorsSrcList: any) {
    alltractorList?.forEach((tractor: any) => {
      if (tractor?.isLive == 0 && tractor?.tractor_status == 'NEW_ARRIVAL') {
        tractor.tractor_status_current = 'New Arrivals';
      }
      if (tractor?.isLive == 0 && tractor?.tractor_status == 'AT_TRANSPORT') {
        tractor.tractor_status_current = 'At Trasport';
      }
      if (
        tractor?.isDraft == 1 &&
        tractor?.isLive == 1 &&
        tractor?.tractordetailadmin?.wareHouseLocation == null
      ) {
        tractor.tractor_status_current = 'At WareHouse';
      }
      if (
        tractor?.isDraft == 1 &&
        tractor?.isLive == 1 &&
        tractor?.tractordetailadmin?.wareHouseLocation != null
      ) {
        tractor.tractor_status_current = 'Alloted(At Dealer)';
      }
      if (tractor?.isDraft == 0 && tractor?.isLive == 1) {
        tractor.tractor_status_current = 'Live';
      }
    });

    allTractorsSrcList?.forEach((tractor: any) => {
      if (tractor?.isLive == 0 && tractor?.tractor_status == 'NEW_ARRIVAL') {
        tractor.tractor_status_current = 'New Arrivals';
      }
      if (tractor?.isLive == 0 && tractor?.tractor_status == 'AT_TRANSPORT') {
        tractor.tractor_status_current = 'At Transport';
      }
      if (
        tractor?.isDraft == 1 &&
        tractor?.isLive == 1 &&
        tractor?.tractordetailadmin?.wareHouseLocation == null
      ) {
        let arch = '';
        if (tractor?.tractor_status == 'ARCHIVED') {
          arch = '(Archived)';
        }
        tractor.tractor_status_current = 'At WareHouse' + arch;
      }
      if (
        tractor?.isDraft == 1 &&
        tractor?.isLive == 1 &&
        tractor?.tractordetailadmin?.wareHouseLocation != null
      ) {
        let arch = '';
        if (tractor?.tractor_status == 'ARCHIVED') {
          arch = '(Archived)';
        }
        tractor.tractor_status_current = 'Alloted(At Dealer)' + arch;
      }
      if (tractor?.isDraft == 0 && tractor?.isLive == 1) {
        tractor.tractor_status_current = 'Live';
      }
    });
  }
  checkedRepairStatus(alltractorList: any, allTractorsSrcList: any) {
    alltractorList?.forEach((tractor: any) => {
      if (tractor?.repairMappedData?.length) {
        if (tractor?.repairMappedData[0]?.isCompleted == 1) {
          tractor.repairStatus = 'Refurbish Completed';
        }
        if (tractor?.repairMappedData[0]?.isCompleted == 0) {
          tractor.repairStatus = 'Refurbish In Progress';
        }
      } else {
        tractor.repairStatus = 'Not Availaible';
      }
    });
    allTractorsSrcList?.forEach((tractor: any) => {
      if (tractor?.repairMappedData?.length) {
        if (tractor?.repairMappedData[0]?.isCompleted == 1) {
          tractor.repairStatus = 'Refurbish Completed';
        }
        if (tractor?.repairMappedData[0]?.isCompleted == 0) {
          tractor.repairStatus = 'Refurbish In Progress';
        }
      } else {
        tractor.repairStatus = 'Not Availaible';
      }
    });
  }

  spinnerPopup: any;
  async showLoadingCrud(message: any, duration: any = 7000) {
    this.spinner = await this.loadingCtrl.create({
      message: message,
      duration: duration,
    });
    this.spinnerPopup.present();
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
  getDataRowObj(src: any, isImage: any, images: any, rowCode: any) {
    let staffDetails: any = this.get_staff();
    //console.log('staffDetails', staffDetails);
    let getStaff = JSON.parse(staffDetails);
    let obj = {
      src: src,
      operate: getStaff?.staffCode,
      isImage: isImage,
      images: images,
      rowCode: rowCode,
    };
    return obj;
  }
  checkLogin() {
    let user = this.get_staff();
    if (user) {
      let userde = JSON.parse(user);
      if (userde) {
        if (userde?.isMultiRole == 0 || !userde?.isMultiRole) {
          if (userde?.staff_role == 'DIGITAL') {
            this.router.navigate(['/digital/customer-management']);
          } else if (userde?.staff_role == 'OPERATIONAL') {
            //  this.router.navigate(['/operational/buffer-stock']);
            this.router.navigate(['/operational/all-tractor-management']);
          } else if (userde?.staff_role == 'PURCHASE') {
            this.router.navigate(['/purchase-management/new-findings-deals']);
          } else if (
            userde?.staff_role == 'SUPER_ADMIN' ||
            userde?.staff_role == 'ADMIN'
          ) {
                 
            this.router.navigate(['/admin-block/reports-tractor']);
          } else if (userde?.staff_role == 'FRANCHISE') {
            this.router.navigate(['/franchise-management/new-tractor']);
          } else if (userde?.staff_role == 'REPAIR') {
            this.router.navigate(['/repair-management/job-dashboard']);
          } else if (userde?.staff_role == 'HR') {
            this.router.navigate(['/hr-deparment/offer-letter']);
          } else if (userde?.staff_role == 'FRANCHISE_OPERATIONS') {
            this.router.navigate([
              '/franchise-operation-deparment/branchwise-tractor-list',
            ]);
          } else if (userde?.staff_role == 'TRANSPORT') {
            this.router.navigate([
              '/transport-department/transport-management',
            ]);
          } else if (userde?.staff_role == 'SELL_DEPARTMENT') {
            this.router.navigate(['/sell-department/live-tractor-list']);
          } else if (userde?.staff_role == 'FINANCE_DEPARTMENT') {
            this.router.navigate(['/finance-department/sold-tractor']);
          } else if (userde?.staff_role == 'RTO_DEPARTMENT') {
            this.router.navigate(['/rto-department/rto-noc']);
          } else if (userde?.staff_role == 'INVENTORY_RECEIVED') {
            this.router.navigate([
              '/inventory-receive-department/inven-received-list',
            ]);
          } else if (userde?.staff_role == 'LEAD_MANAGEMENT') {
            this.router.navigate(['/lead-management/customer-management']);
          } else if (userde?.staff_role == 'SALES_OFFICER') {
            this.router.navigate(['/sales-officer/so-dashbord']);
          } else if (userde?.staff_role == 'SALES_HEAD') {
            this.router.navigate(['/sales-head/sales-head-enquiry-list']);
          } else if (userde?.staff_role == 'TERRITORY_MANAGER') {
            this.router.navigate([
              '/tarritory-manager/tarritory-manager-enquiry-list',
            ]);
          }
          else if (userde?.staff_role == 'ACCOUNT-DEPARTMENT') {
            this.router.navigate([
              '/account-department/account-tractor',
            ]);
          }
            else if (userde?.staff_role == 'TM_ACCOUNT') {
            this.router.navigate([
              '/tm-account/tm-account-dashboard',
            ]);
            this.enterPassKey()
          }

        } else {
          if (userde?.currentRole == 'DIGITAL') {
            this.router.navigate(['/digital/customer-management']);
          } else if (userde?.currentRole == 'OPERATIONAL') {
            this.router.navigate(['/operational/all-tractor-management']);
          } else if (userde?.currentRole == 'PURCHASE') {
            this.router.navigate(['/purchase-management/new-findings-deals']);
          } else if (
            userde?.currentRole == 'SUPER_ADMIN' ||
            userde?.currentRole == 'ADMIN'
          ) {
            this.router.navigate(['/admin-block/reports-tractor']);
          } else if (userde?.currentRole == 'FRANCHISE') {
            this.router.navigate(['/franchise-management/new-tractor']);
          } else if (userde?.currentRole == 'REPAIR') {
            this.router.navigate(['/repair-management/job-dashboard']);
          } else if (userde?.currentRole == 'HR') {
            this.router.navigate(['/hr-deparment/offer-letter']);
          } else if (userde?.currentRole == 'FRANCHISE_OPERATIONS') {
            this.router.navigate([
              '/franchise-operation-deparment/branchwise-tractor-list',
            ]);
          } else if (userde?.currentRole == 'TRANSPORT') {
            this.router.navigate([
              '/transport-department/transport-management',
            ]);
          } else if (userde?.currentRole == 'SELL_DEPARTMENT') {
            this.router.navigate(['/sell-department/live-tractor-list']);
          } else if (userde?.currentRole == 'FINANCE_DEPARTMENT') {
            this.router.navigate(['/finance-department/sold-tractor']);
          } else if (userde?.currentRole == 'RTO_DEPARTMENT') {
            this.router.navigate(['/rto-department/rto-noc']);
          } else if (userde?.currentRole == 'INVENTORY_RECEIVED') {
            this.router.navigate([
              '/inventory-receive-department/inven-received-list',
            ]);
          } else if (userde?.currentRole == 'LEAD_MANAGEMENT') {
            this.router.navigate(['/lead-management/customer-management']);
          } else if (userde?.currentRole == 'SALES_OFFICER') {
            this.router.navigate(['/sales-officer/so-dashbord']);
          } else if (userde?.currentRole == 'SALES_HEAD') {
            this.router.navigate(['/sales-head/sales-head-enquiry-list']);
          } else if (userde?.currentRole == 'TERRITORY_MANAGER') {
            this.router.navigate([
              '/tarritory-manager/tarritory-manager-enquiry-list',
            ]);
          }
                 else if (userde?.currentRole == 'ACCOUNT-DEPARTMENT') {
            this.router.navigate([
              '/account-department/account-tractor',
            ]);
          }
              else if (userde?.currentRole == 'TM_ACCOUNT') {
            this.router.navigate([
              '/tm-account/tm-account-dashboard',
            ]);
             this.enterPassKey()
          }
        }
      }
    } else {
      this.router.navigate(['/login']);
    }
  }
  getDataId(src: any, isImage: any, images: any, id: any) {
    let user = this.get_staff();
    let obj: any;
    if (user) {
      let userde = JSON.parse(user);
      obj = {
        src: src,
        operate: userde?.staffCode,
        isImage: isImage,
        images: images,

        id: id,
      };
    }
    return obj;
  }
  setModelDetail(data: any, modelForm: any) {
    modelForm.controls['brandID'].setValue(data?.brandID);
    modelForm.controls['brandName'].setValue(data?.brandName);
    modelForm.controls['modalID'].setValue(data?.id);
    modelForm.controls['modalName'].setValue(data?.name);
    modelForm.controls['name'].setValue(data?.name);
    let engine = modelForm.controls['engine'] as FormGroup;
    engine.controls['noOfCylinders'].setValue(data?.engine?.noOfCylinders);
    engine.controls['hp'].setValue(data?.engine?.hp);
    engine.controls['capacity'].setValue(data?.engine?.capacity);
    engine.controls['engineRatedRpm'].setValue(data?.engine?.engineRatedRpm);
    engine.controls['cooling'].setValue(data?.engine?.cooling);
    engine.controls['airFilter'].setValue(data?.engine?.airFilter);
    engine.controls['ptoHp'].setValue(data?.engine?.ptoHp);
    engine.controls['fuelPump'].setValue(data?.engine?.fuelPump);
    engine.controls['torque'].setValue(data?.engine?.torque);
    let transmission = modelForm.controls['transmission'] as FormGroup;
    transmission.controls['type'].setValue(data?.transmission?.type);
    transmission.controls['clutch'].setValue(data?.transmission?.clutch);
    transmission.controls['gearBox'].setValue(data?.transmission?.gearBox);
    transmission.controls['battery'].setValue(data?.transmission?.battery);
    transmission.controls['alternator'].setValue(
      data?.transmission?.alternator,
    );
    transmission.controls['forwardSpeed'].setValue(
      data?.transmission?.forwardSpeed,
    );
    transmission.controls['reverseSpeed'].setValue(
      data?.transmission?.reverseSpeed,
    );
    let brakes = modelForm.controls['brakes'] as FormGroup;
    brakes.controls['brakes'].setValue(data?.brakes?.brakes);
    let steering = modelForm.controls['steering'] as FormGroup;
    steering.controls['type'].setValue(data?.steering?.type);
    steering.controls['steeringColumn'].setValue(
      data?.steering?.steeringColumn,
    );
    let powertakeof = modelForm.controls['powertakeof'] as FormGroup;
    powertakeof.controls['type'].setValue(data?.powertakeof?.type);
    powertakeof.controls['rpm'].setValue(data?.powertakeof?.rpm);
    let fueltank = modelForm.controls['fueltank'] as FormGroup;
    fueltank.controls['capacity'].setValue(data?.fueltank?.capacity);
    let dimensionandwieght = modelForm.controls[
      'dimensionandwieght'
    ] as FormGroup;
    dimensionandwieght.controls['totalWeight'].setValue(
      data?.dimensionandwieght?.totalWeight,
    );
    dimensionandwieght.controls['wheelBase'].setValue(
      data?.dimensionandwieght?.wheelBase,
    );
    dimensionandwieght.controls['overallWidth'].setValue(
      data?.dimensionandwieght?.overallWidth,
    );
    let hydraulics = modelForm.controls['hydraulics'] as FormGroup;
    hydraulics.controls['liftingCapacity'].setValue(
      data?.hydraulics?.liftingCapacity,
    );
    hydraulics.controls['threePointLinkage'].setValue(
      data?.hydraulics?.threePointLinkage,
    );
    let wheelsandtyres = modelForm.controls['wheelsandtyres'] as FormGroup;
    wheelsandtyres.controls['wheelDrive'].setValue(
      data?.wheelsandtyres?.wheelDrive,
    );
    wheelsandtyres.controls['front'].setValue(data?.wheelsandtyres?.front);
    wheelsandtyres.controls['rear'].setValue(data?.wheelsandtyres?.rear);
    let otherinformation = modelForm.controls['otherinformation'] as FormGroup;
    otherinformation.controls['accessories'].setValue(
      data?.otherinformation?.accessories,
    );
    otherinformation.controls['warranty'].setValue(
      data?.otherinformation?.warranty,
    );
    console.log('setModelDetail', modelForm.value);
  }
  staffDetails: any;
  initialize(
    data: any,
    modelForm: FormGroup,
    isStockEntry: any = false,
    tractor_status: any = 'NEW_ARRIVAL',
    isInventoryStock: any = false,
    inventoryStoreId: any = null,
  ) {
    let staffDetails: any = this.get_staff();
    console.log('staffDetails', staffDetails);
    this.staffDetails = JSON.parse(staffDetails);
    // console.log("this.data",this.data.purchasedetail);
    if (isStockEntry) {
      tractor_status = 'IN_ARRIVAL_STOCK';
      isInventoryStock = true;
      inventoryStoreId = this.staffDetails?.storeId;
    }
    modelForm = this.fb.group({
      brandID: new FormControl(data?.brandID || null, [Validators.required]),

      brandName: new FormControl(data?.brandName || null, [
        Validators.required,
      ]),
      tractor_status: new FormControl(data?.tractor_status || tractor_status, [
        Validators.required,
      ]),
      modalID: new FormControl(data?.modalID || null, [Validators.required]),

      rtoEstimationCost: new FormControl(data?.rtoEstimationCost || null),
      inwardEstimationCost: new FormControl(data?.inwardEstimationCost || null),
      maintainanceEstimationCost: new FormControl(
        data?.maintainanceEstimationCost || null,
      ),

      hours: new FormControl(data?.hours || null, [Validators.required]),
      insurance_cost: new FormControl(data?.insurance_cost || null, []),
      rto_cost: new FormControl(data?.rto_cost || null, []),
      isBackDateEntry: new FormControl(data?.isBackDateEntry || false, []),
      backDate: new FormControl(data?.backDate || null, []),
      //  dealerPrice: new FormControl(this.data?.dealerPrice || null, [
      //   Validators.required,
      // ]),

      modalName: new FormControl(data?.modalName || null, [
        Validators.required,
      ]),
      name: new FormControl(data?.name || null, [Validators.required]),
      isNewArrival: new FormControl(true, [Validators.required]),
      isLive: new FormControl(false, [Validators.required]),
      hindiTranslation: new FormControl(data?.hindiTranslation || null),
      isInventoryStock: new FormControl(
        data?.isInventoryStock || isInventoryStock,
      ),
      inventoryStoreId: new FormControl(
        data?.inventoryStoreId || inventoryStoreId,
      ),

      //  isActive: new FormControl(this.data?.isActive || false, []),
      city: new FormControl(null),

      //  registractionNo: new FormControl(this.data?.registractionNo || null, []),
      yearOfManufactoring: new FormControl(
        Number(data?.yearOfManufactoring) || null,
        [Validators.required],
      ),
      discount: new FormControl(data?.discount || null),
      price: new FormControl(data?.price || null, []),
      discountedPrice: new FormControl(data?.discountedPrice || null),

      frontImage: new FormGroup({
        file: new FormControl(null, []),
        url: new FormControl(null),
      }),
      backImage: new FormGroup({
        file: new FormControl(null, []),
        url: new FormControl(null),
      }),
      leftImage: new FormGroup({
        file: new FormControl(null, []),
        url: new FormControl(null),
      }),
      displayImage: new FormGroup({
        file: new FormControl(null, []),
        url: new FormControl(null),
      }),
      rightImage: new FormGroup({
        file: new FormControl(null, []),
        url: new FormControl(null),
      }),
      actionByid: new FormControl(this.staffDetails?.staffCode, [
        Validators.required,
      ]),
      // tags: new FormArray([]),
      engine: this.fb.group({
        noOfCylinders: new FormControl(data?.engine?.noOfCylinders || null, [
          Validators.required,
        ]),
        hp: new FormControl(data?.engine?.hp || null, [Validators.required]),
        capacity: new FormControl(data?.engine?.capacity || null, [
          Validators.required,
        ]),
        engineRatedRpm: new FormControl(data?.engine?.engineRatedRpm || null, [
          Validators.required,
        ]),
        cooling: new FormControl(data?.engine?.cooling || null, [
          Validators.required,
        ]),
        airFilter: new FormControl(data?.engine?.airFilter || null, [
          Validators.required,
        ]),
        ptoHp: new FormControl(data?.engine?.ptoHp || null, [
          Validators.required,
        ]),
        fuelPump: new FormControl(data?.engine?.fuelPump || null, [
          Validators.required,
        ]),
        torque: new FormControl(data?.engine?.torque || null, [
          Validators.required,
        ]),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      transmission: this.fb.group({
        type: new FormControl(data?.transmission?.type || null, [
          Validators.required,
        ]),
        clutch: new FormControl(data?.transmission?.clutch || null, [
          Validators.required,
        ]),
        gearBox: new FormControl(data?.transmission?.gearBox || null, [
          Validators.required,
        ]),
        battery: new FormControl(data?.transmission?.battery || null, [
          Validators.required,
        ]),
        alternator: new FormControl(data?.transmission?.alternator || null, [
          Validators.required,
        ]),
        forwardSpeed: new FormControl(
          data?.transmission?.forwardSpeed || null,
          [Validators.required],
        ),
        reverseSpeed: new FormControl(
          data?.transmission?.reverseSpeed || null,
          [Validators.required],
        ),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      brakes: this.fb.group({
        brakes: new FormControl(data?.brakes?.brakes || null, [
          Validators.required,
        ]),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      steering: this.fb.group({
        type: new FormControl(data?.steering?.type || null, [
          Validators.required,
        ]),
        steeringColumn: new FormControl(
          data?.steering?.steeringColumn || null,
          [Validators.required],
        ),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      powertakeof: this.fb.group({
        type: new FormControl(data?.powertakeof?.type || null, [
          Validators.required,
        ]),
        rpm: new FormControl(data?.powertakeof?.rpm || null, [
          Validators.required,
        ]),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      fueltank: this.fb.group({
        capacity: new FormControl(data?.fueltank?.capacity || null, [
          Validators.required,
        ]),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      dimensionandwieght: this.fb.group({
        totalWeight: new FormControl(
          data?.dimensionandwieght?.totalWeight || null,
          [Validators.required],
        ),
        wheelBase: new FormControl(
          data?.dimensionandwieght?.wheelBase || null,
          [Validators.required],
        ),

        overallWidth: new FormControl(
          data?.dimensionandwieght?.overallWidth || null,
          [Validators.required],
        ),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      hydraulics: this.fb.group({
        liftingCapacity: new FormControl(
          data?.hydraulics?.liftingCapacity || null,
          [Validators.required],
        ),
        threePointLinkage: new FormControl(
          data?.hydraulics?.threePointLinkage || null,
          [Validators.required],
        ),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      wheelsandtyres: this.fb.group({
        wheelDrive: new FormControl(data?.wheelsandtyres?.wheelDrive || null, [
          Validators.required,
        ]),
        front: new FormControl(data?.wheelsandtyres?.front || null, [
          Validators.required,
        ]),
        rear: new FormControl(data?.wheelsandtyres?.rear || null, [
          Validators.required,
        ]),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      otherinformation: this.fb.group({
        accessories: new FormControl(
          data?.otherinformation?.accessories || null,
          [Validators.required],
        ),
        warranty: new FormControl(data?.otherinformation?.warranty || null, [
          Validators.required,
        ]),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      tractordetailadmin: this.fb.group({
        nameOfSeller: new FormControl(
          data?.tractordetailadmin?.nameOfSeller || null,
        ),
        address: new FormControl(data?.tractordetailadmin?.address || null),
        // city: new FormControl(this.data?.tractordetailadmin?.city || null),
        contact1: new FormControl(data?.tractordetailadmin?.contact1 || null),
        contact2: new FormControl(data?.tractordetailadmin?.contact2 || null),
        brokerId: new FormControl(data?.tractordetailadmin?.brokerId || null),
        companyRepresentative: new FormControl(
          data?.tractordetailadmin?.companyRepresentative || null,
        ),
        wareHouseLocation: new FormControl(
          data?.tractordetailadmin?.wareHouseLocation || null,
        ),
        purchanseDate: new FormControl(
          data?.tractordetailadmin?.purchanseDate || null,
        ),
        repairngCost: new FormControl(
          data?.tractordetailadmin?.repairngCost || null,
        ),
        repairingCenter: new FormControl(
          data?.tractordetailadmin?.repairingCenter || null,
        ),

        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
      purchasedetail: this.fb.group({
        nameOfSeller: new FormControl(
          data?.purchasedetail?.nameOfSeller || null,
        ),
        dealer_id: new FormControl(
          data?.purchasedetail?.dealer_id || null,
        ),
        address: new FormControl(data?.purchasedetail?.address || null),
        //city: new FormControl(this.data?.purchasedetail?.city || null),
        purchasePrice: new FormControl(
          data?.purchasedetail?.purchasePrice || null,
        ),
        contact1: new FormControl(data?.purchasedetail?.contact1 || null),
        contact2: new FormControl(data?.purchasedetail?.contact2 || null),
        chasisNumber: new FormControl(
          data?.purchasedetail?.chasisNumber || null,
        ),
        registrationNumber: new FormControl(
          data?.purchasedetail?.registrationNumber || null,
        ),
        engineNumber: new FormControl(
          data?.purchasedetail?.engineNumber || null,
        ),
        typeOfPurchase: new FormControl(
          data?.purchasedetail?.typeOfPurchase || null,
        ),
        companyRepresentative: new FormControl(
          data?.purchasedetail?.companyRepresentative || null,
        ),

        purchanseDate: new FormControl(
          data?.purchasedetail?.purchanseDate || null,
        ),

        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
        bankNameAuction: new FormControl(
          data?.purchasedetail?.bankNameAuction || null,
        ),
        parkLocation: new FormControl(
          data?.purchasedetail?.parkLocation || null,
        ),
        expectedDateOfArrival: new FormControl(
          data?.purchasedetail?.expectedDateOfArrival || null,
        ),
        amountTransferDate: new FormControl(
          data?.purchasedetail?.amountTransferDate || null,
        ),
      }),
      inspection: this.fb.group({
        bumper: new FormControl(data?.inspection?.bumper || null, []),
        headLight: new FormControl(data?.inspection?.headLight || null, []),
        bumperGril: new FormControl(data?.inspection?.bumperGril || null, []),
        brandLogo: new FormControl(data?.inspection?.brandLogo || null, []),
        frontAxe: new FormControl(data?.inspection?.frontAxe || null, []),
        mufflerSpark: new FormControl(
          data?.inspection?.mufflerSpark || null,
          [],
        ),
        tractorTrolley: new FormControl(
          data?.inspection?.tractorTrolley || null,
          [],
        ),
        tyreFrontRight: new FormControl(
          data?.inspection?.tyreFrontRight || null,
          [],
        ),
        tyreFrontLeft: new FormControl(
          data?.inspection?.tyreFrontLeft || null,
          [],
        ),
        tyreBackRight: new FormControl(
          data?.inspection?.tyreBackRight || null,
          [],
        ),
        tyreBackLeft: new FormControl(
          data?.inspection?.tyreBackLeft || null,
          [],
        ),
        gearShiftLever: new FormControl(
          data?.inspection?.gearShiftLever || null,
          [],
        ),
        highSpeedShiftLever: new FormControl(
          data?.inspection?.highSpeedShiftLever || null,
          [],
        ),
        runningBoard: new FormControl(
          data?.inspection?.runningBoard || null,
          [],
        ),
        seats: new FormControl(data?.inspection?.seats || null, []),
        seatFunction: new FormControl(
          data?.inspection?.seatFunction || null,
          [],
        ),
        steeringWheel: new FormControl(
          data?.inspection?.steeringWheel || null,
          [],
        ),
        dashboard: new FormControl(data?.inspection?.dashboard || null, []),
        acceleratorPedal: new FormControl(
          data?.inspection?.acceleratorPedal || null,
          [],
        ),
        acceleratorPedalPlay: new FormControl(
          data?.inspection?.acceleratorPedalPlay || null,
          [],
        ),
        breakPedal: new FormControl(data?.inspection?.breakPedal || null, []),
        breakPedalPlay: new FormControl(
          data?.inspection?.breakPedalPlay || null,
          [],
        ),
        clutchPedal: new FormControl(data?.inspection?.clutchPedal || null, []),
        clutchPedalPlay: new FormControl(
          data?.inspection?.clutchPedalPlay || null,
          [],
        ),
        starts: new FormControl(data?.inspection?.starts || null, []),
        driveForward: new FormControl(
          data?.inspection?.driveForward || null,
          [],
        ),
        driveBackward: new FormControl(
          data?.inspection?.driveBackward || null,
          [],
        ),
        engine: new FormControl(data?.inspection?.engine || null, []),
        driveTrain: new FormControl(data?.inspection?.driveTrain || null, []),
        engineComartmentCondition: new FormControl(
          data?.inspection?.engineComartmentCondition || null,
          [],
        ),
        suspension: new FormControl(data?.inspection?.suspension || null, []),
        leakageInHydraulics: new FormControl(
          data?.inspection?.leakageInHydraulics || null,
          [],
        ),
        powerTakeOf: new FormControl(data?.inspection?.powerTakeOf || null, []),
        hosesDamaged: new FormControl(
          data?.inspection?.hosesDamaged || null,
          [],
        ),
        detailsType: new FormControl('TRACTOR_DETAILS', [Validators.required]),
        actionByid: new FormControl(this.staffDetails?.staffCode, [
          Validators.required,
        ]),
      }),
    });
    console.log('modelForm', modelForm.value);
    return modelForm;

    //  if (this.data?.images?.length) {
    //    this.loadedImages = this.data?.images;
    //  }
  }
}
