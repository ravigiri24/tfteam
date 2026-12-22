import { Component, OnInit } from '@angular/core';

import { ApiService } from 'src/app/api.service';

import { ShareService } from 'src/app/share.service';

import { ModalController } from '@ionic/angular';


import { Router } from '@angular/router';

import { CommonMethodService } from 'src/app/common-method.service';
import { SearchTractorWithTfCodeComponent } from 'src/app/shared-components/search-tractor-with-tf-code/search-tractor-with-tf-code.component';
import { GlobalFilterTractorComponent } from 'src/app/shared-components/global-filter-tractor/global-filter-tractor.component';
@Component({
  selector: 'app-tm-account-tractor-list',
  templateUrl: './tm-account-tractor-list.component.html',
  styleUrls: ['./tm-account-tractor-list.component.scss'],
})
export class TmAccountTractorListComponent  implements OnInit {
  constructor(
    private api: ApiService,
    public share: ShareService,
    private modalCtrl: ModalController,
    private router: Router,
    private commonMethod: CommonMethodService,
  ) {}
  alltractorList: any = [];
  ngOnInit() {}
  selectedStore: any;
  ionViewWillEnter() {
    this.alltractorList = [];
    this.resetFilterVal();

    this.getBrandList();
  
  }
  showDateFilter=false
  storesList: any = [];
  getAllotStoreToAssignStaff() {
  
    let obj: any = this.share.getStaffObj();

    //obj.staff_id = this.staffDetails?.id;
    obj.staff_id = this.share?.getStaffCloneId(this.staffDetails);
    obj.session_key = this.share?.getAuthorizationSession();
    
    this.share.showLoading('Loading...');
    this.api.postapi('getAllotedToStaffStoreSession', obj).subscribe(
      (res: any) => {
        this.storesList = res.data;
      //  this.share?.spinner?.dismiss();
        this.getWareHouseList();

        
      },
      (error: any) => {}
    );
  }
  checkedAll = true;
  selectedBrand: any = [];
  lower = 0;
  upper = 0;
  yearChecked = 'ALL';
  resetFilterVal() {
    this.checkedAll = true;
    this.selectedBrand = [];
    this.allFilterList = [];

    this.lower = 0;
    this.listBy = 'ACTIVE';
    this.filterBy = 'NOT_SOLD';
    this.upper = 1500000;
    this.yearChecked = 'ALL';
  }
  warehouseList: any = [];

  allotedWareHouse: any = [];
  getWareHouseList(loader: any = false) {
    let staffDetails: any = this.share.get_staff();

    this.staffDetails = JSON.parse(staffDetails);
    //if(loader){
    // this.share.showLoading('Loading...');
    // }
    let obj: any = this.share.getListObj('warehouselocation', false, [], true);
    obj.storeId = this.staffDetails?.storeId;
    obj.session_key = this.share.getAuthorizationSession();
    this.share.showLoading('Loading...');
    setTimeout(() => {
      this.api.postapi('getDataListSession', obj).subscribe(
        (res: any) => {
           this.warehouseList = res?.data;
          this.warehouseList = this.warehouseList.reverse();
               
          this.share.putAllInWareHouse(this.warehouseList);
         
          console.log('this.warehouseList', this.warehouseList);
          if (!loader) {
          this.selectedStore = this.warehouseList[1]?.id;

      
          //  this.getAllTractorListStorewise();
            //   this.share.spinner?.dismiss();
          }

              let allotedStore = this.storesList;
          let warehouseList: any = [];
          this.warehouseList?.forEach((ware: any) => {
            let checkIn = allotedStore?.find(
              (store: any) => store.store_id == ware?.id
            );
            if (checkIn) {
              let findI = this.warehouseList?.findIndex(
                (wareIn: any) => wareIn?.id == ware?.id
              );
              warehouseList.push(ware);
            }
          });
          warehouseList.unshift({ id: 'ALL', name: 'All' });
          this.allotedWareHouse = warehouseList;
          console.log('this.warehouseList', this.warehouseList);
          if (!loader) {
            if (this.allotedWareHouse?.length) {
            this.selectedStore = this.warehouseList[1]?.id;

          this.getDataByFilter(true);
            }
          
          }
        },
        (error: any) => {},
      );
    }, 0);
  }
      tractorListStorewise(e: any) {
    this.selectedStore = e?.selectedStore;
    this.getDataByFilter(true);
  }

  allTractorsSrcList: any;
  getAllTractorListStorewise(loader: any = false) {
    // let staffDetails: any = this.share.get_staff();
    // this.staffDetails = JSON.parse(staffDetails);
    // if (!this.selectedStore) {
    //   this.selectedStore = this.warehouseList[0]?.id;
    // }
    // let obj = {
    //   operate: this.staffDetails?.staffCode,
    //   store_id: this.selectedStore,
    // };
    // if (loader) {
    //   this.share.showLoading('Loading...', 1000);
    // }
    // this.alltractorList = [];
    // let takingTime = true;
    // setTimeout(() => {
    //   if (takingTime) {
    //     this.share.presentToast('Taking Time,Please Wait...');
    //   }
    // }, 2000);
    // this.api.postapi('getTractorsListStoreWise', obj).subscribe(
    //   (res: any) => {
    //     this.alltractorList = res?.data;
    //     this.allTractorsSrcList = res?.data;
    //     this.putMappedValue();
    //     this.putImage();
    //     this.traceTractorPosition();
    //     this.checkedRepairStatus();
    //     setTimeout(() => {
    //       this.share.spinner.dismiss('active_one');
    //     }, 0);


    //     takingTime = false;
    //     this.filterActiveAndFilterBy();

    
    //   },
    //   (error: any) => {},
    // );
  }
  checkedRepairStatus() {
    this.alltractorList?.forEach((tractor: any) => {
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
    this.allTractorsSrcList?.forEach((tractor: any) => {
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
    totalListCount=0
    showData=false
getDataByFilter(loader: any, listType: any = 'UP') {

  let staffDetails: any = this.share.get_staff();
  this.staffDetails = JSON.parse(staffDetails);

  let brandList: any = [];

  this.selectedBrand?.forEach((f: any) => {
    brandList.push(f?.id);
  });

  let listBy = [{ filter: this.listBy }];
  let brand = [{ filter: "ALL" }];

  let obj: any = {
    listBy: listBy,
    filterBy: [{ filter: this.filterBy }],
    brand: brand,
    lower: this.lower,
    checkedAll: this.checkedAll,
    listType: listType,
    brandList: brandList,
    upper: this.upper,
    yearChecked: this.yearChecked,
    session_key: this.share.getAuthorizationSession(),
    store_id: this.selectedStore
  };

  if (loader) {
    this.share.showLoading('Loading...', 1000);
  }

  let takingTime = true;
  this.showData = false;

  setTimeout(() => {
    if (takingTime) {
      this.share.presentToast('Taking Time,Please Wait...');
    }
  }, 2000);

  this.api.postapi('getTractorsListStoreWiseFilerWiseSession', obj).subscribe(

    async (res: any) => {

      takingTime = false;

      // SESSION EXPIRED
      if (res?.msg == 'Session Expired') {

        await this.share.spinner.dismiss('active_one');

        const pass = await this.share.enterPassKey();

        if (pass === true) {

          // Retry API with fresh session key
          this.getDataByFilter(loader, listType);

        } else {
          this.showData = true;
        }

        return;
      }

      // EXISTING BUSINESS LOGIC
      if (res?.status == true) {

        this.allTractorsSrcList = res?.data?.tractorList;

        let responsData = res?.data?.tractorList;

        this.totalListCount = res?.data?.totalDataCount;
        this.share.totalCount = res?.data?.totalDataCount;

        if (listType == 'UP') {

          this.alltractorList = responsData;

        } else {

          if (this.alltractorList?.length < this.share.totalCount) {

            this.alltractorList = [
              ...this.alltractorList,
              ...responsData
            ];

          }
        }

        this.putImage();
        this.traceTractorPosition();
      }

      this.showData = true;

      setTimeout(() => {
        this.share.spinner.dismiss('active_one');
      }, 0);

    },

    (error: any) => {
      takingTime = false;
      this.showData = true;
      this.share.spinner.dismiss('active_one');
    }

  );
}
  traceTractorPosition() {
    this.alltractorList?.forEach((tractor: any) => {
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

    this.allTractorsSrcList?.forEach((tractor: any) => {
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
  putImage() {
    this.alltractorList?.forEach((tractor: any) => {
      this.share.getImagesToShowPut(tractor);
    });
    this.allTractorsSrcList?.forEach((tractor: any) => {
      this.share.getImagesToShowPut(tractor);
    });
  }
  putMappedValue() {
    this.alltractorList?.forEach((trac: any) => {
      if (trac?.repairMappedData?.length > 0) {
        trac.isMapped = true;
      } else {
        trac.isMapped = false;
      }
    });
    this.allTractorsSrcList?.forEach((trac: any) => {
      if (trac?.repairMappedData?.length > 0) {
        trac.isMapped = true;
      } else {
        trac.isMapped = false;
      }
    });
  }
  listBy = 'ACTIVE';
  filterBy: any = 'NOT_SOLD';

  filterActiveAndFilterBy() {
    this.share.showLoading('Rendering Data', 2000);
    this.alltractorList = [];
    setTimeout(() => {
      let tractorList: any = [];
      if (this.listBy == 'ALL') {
        tractorList = JSON.parse(JSON.stringify(this.allTractorsSrcList));
      } else if (this.listBy == 'ARCHIVED') {
        tractorList = this.allTractorsSrcList.filter(
          (f: any) => f.tractor_status == 'ARCHIVED',
        );
      } else if (this.listBy == 'ACTIVE') {
        tractorList = this.allTractorsSrcList.filter(
          (f: any) => f.tractor_status != 'ARCHIVED',
        );
      }
      if (this.filterBy == 'ALL') {
        tractorList = tractorList;
      } else if (this.filterBy == 'SOLD') {
        tractorList = tractorList?.filter((f: any) => f?.isSold == 1);
      } else if (this.filterBy == 'NOT_SOLD') {
        // tractorList = tractorList?.filter(
        //   (f: any) =>
        //     f?.isSold == 0 &&
        //     (f?.getBookedStatus?.currentStatus != 'OPEN' ||
        //       !f?.getBookedStatus),
        // );
        tractorList = tractorList?.filter((f: any) => f?.isSold == 0);
      } else if (this.filterBy == 'BOOKED') {
        tractorList = tractorList?.filter(
          (f: any) =>
            f?.isSold == 0 && f?.getBookedStatus?.currentStatus == 'OPEN',
        );
      }
      if (this.filterBy == 'MAPPED') {
        tractorList = tractorList?.filter(
          (f: any) => f?.repairMappedData?.length > 0,
        );
      }
        if (this.filterBy == 'MAPPED_UNSOLD') {
        tractorList = tractorList?.filter(
          (f: any) => f?.repairMappedData?.length > 0 && (f.isSold==0 && f.isSoldToDealer==0)
        );
      }
      if (this.filterBy == 'NOT_MAPPED') {
        tractorList = tractorList?.filter(
          (f: any) => f?.repairMappedData?.length == 0,
        );
      }
      if (this.filterBy == '0_IMAGE') {
        tractorList = tractorList?.filter(
          (f: any) => f?.imagesInTractor?.length == 0,
        );
      }
      if (this.filterBy == 'SOLD_TO_DEALER') {
        tractorList = tractorList?.filter((f: any) => f?.isSoldToDealer == 1);
      }
      if (this.filterBy == 'SOLD_NOT_TO_DEALER') {
        tractorList = tractorList?.filter((f: any) => f?.isSoldToDealer == 0);
      }
      if (this.filterBy == 'AT_WAREHOUSE') {
        tractorList = tractorList?.filter(
          (f: any) =>
            f?.isDraft == 1 &&
            f?.isLive == 1 &&
            f?.tractordetailadmin?.wareHouseLocation == null,
        );
      }
       if (this.filterBy == 'SCRAP_TRACTOR') {
   
        tractorList = tractorList?.filter((f: any) => f?.isScrap == 1);
      }

      this.sortByFilter(tractorList);
    }, 0);
  }
  sortByFilter(tractorList: any) {
    let filteredList = [];
    if (!this.checkedAll) {
      // filteredList = this.share.filterByBrand(
      //   this.allTractorsSrcList,
      //   this.selectedBrand
      // );
      filteredList = this.share.filterByBrand(tractorList, this.selectedBrand);
    } else {
      filteredList = JSON.parse(JSON.stringify(tractorList));
    }
    filteredList = this.share.filterByPrice(
      filteredList,
      this.lower,
      this.upper,
    );

    filteredList = this.share.filterByManuYear(filteredList, this.yearChecked);
    this.allFilterList = filteredList;
    if (filteredList?.length > 30) {
      this.alltractorList = filteredList.slice(0, 30);
      this.holddingList = filteredList.slice(30, filteredList?.length);
    } else {
      this.alltractorList = filteredList;
      this.holddingList = [];
    }

    //console.log("this.holddingList",this.holddingList,'this.alltractorList',this.alltractorList);

    //this.alltractorList = filteredList;

    // if (this.alltractorList?.length > 50) {
    //   this.alltractorList=this.alltractorList.splice(50)

    // }else{
    //   this.share.spinner.dismiss()
    // }
    this.holddingList?.forEach((tractor: any) => {
      this.share.getImagesToShow(tractor);
    });
  }

      expandListEvent() {
   this.getDataByFilter(true,'DOWN')

    // this.share.presentToast('Expanding...');
    // setTimeout(() => {
    //   if (this.alltractorList?.length < this.allFilterList?.length) {
    //     this.alltractorList = [...this.alltractorList, ...this.holddingList];
    //   }
    // }, 0);

    // setTimeout(() => {
    
    // }, 0);
  }
  holddingList: any = [];
  allFilterList: any = [];
  headerDisplayArray = [
    { name: 'Search', icon: 'search-outline' },
    { name: 'Filter', icon: 'cog-outline' },
  ];
  actionEventHeader(e: any) {
    if (e?.name == 'Search') {
      this.searchTractor();
    } else if (e?.name == 'Filter') {
      this.openFilter();
    }
  }

  async openFilter() {
    const modal = await this.modalCtrl.create({
      component: GlobalFilterTractorComponent,
      componentProps: {
        filterBy: this.filterBy,
        listBy: this.listBy,
        listColorClass: this.listColorClass,
        optionsArray: [
          { displayName: 'All', value: 'ALL' },

          { displayName: 'Not Sold', value: 'NOT_SOLD' },
          { displayName: 'Sold', value: 'SOLD' },
          { displayName: 'Booked', value: 'BOOKED' },

        ],
        selectedBrand: this.selectedBrand,
        checkedAll: this.checkedAll,
        lower: this.lower,
        upper: this.upper,
        yearChecked: this.yearChecked,
        brandList: this.brandList,
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();

    if (data) {
      this.selectedBrand = data?.selectedBrand;
      this.checkedAll = data?.checkedAll;
      this.lower = data?.lower;
      this.upper = data?.upper;
      this.yearChecked = data?.yearChecked;
      this.listBy = data?.listBy;
      this.filterBy = data?.filterBy;
      //this.filterActiveAndFilterBy();
      this.getDataByFilter(true);
    }
  }
  listColorClass = 'secondColor';
  buttonArray: any = [
 
    {
      name: 'Received Cash',
      action: 'ReceivedCash',
      image: './././assets/images/rupee-sign.png',
    },
   
 
  ];
  tractorListButtons = [
    ...this.buttonArray
  
  ];
  keyList: any = [
    { key: 'Model', value: 'name', type: 'INPUT' },
    { key: 'TF Code', value: 'registractionNo', type: 'INPUT' },
    { key: 'Hours', value: 'hours', type: 'INPUT' },
    { key: 'Selling Price', value: 'sellingprice', type: 'INPUT' },
    { key: 'Manufactoring', value: 'yearOfManufactoring', type: 'INPUT' },

    { key: 'Is Sold', value: 'isSold', type: 'CONDITIONAL' },
    { key: 'Mapped To Repair', value: 'isMapped', type: 'CONDITIONAL' },
    { key: 'Refurbish Status', value: 'repairStatus', type: 'INPUT' },
    { key: 'Status', value: 'tractor_status_current', type: 'INPUT' },
    { key: 'Booked', value: 'bookedStatus', type: 'INPUT' },

    {
      key: 'Franchise(Alloted)',
      getFromObj: true,
      objName: 'franchiseDettails',
      value: 'name',
      type: 'INPUT',
    },
    { key: 'Registered Date', value: 'createdOn', type: 'DATE' },
  ];
  search = {
    registractionNo: null,
  };
  async actionEventCall(e: any) {
    await this.commonMethod.actionEventCall(e, {
      optionsUploadButtonArray: [],
    });

    if (this.commonMethod.reloadMethod) {
     // this.getTractorList();
          this.getDataByFilter(true)
    }

    console.log('actionEventCall', e);
  }
  refreshList() {
    //this.getTractorList();
    this.getDataByFilter(true)
  }
  brandList: any = [];
  //selectedBrand: any;
getBrandList(loader: any = false) {

  let staffDetails: any = this.share.get_staff();

  this.staffDetails = JSON.parse(staffDetails);

  this.share.showLoading('Loading...');

  let obj: any = this.share.getListObj('brand', false, [], true);

  obj.storeId = this.staffDetails?.storeId;
  obj.session_key = this.share.getAuthorizationSession();

  setTimeout(() => {

    this.api.postapi('getDataListSession', obj).subscribe(

      async (res: any) => {
        this.share.spinner.dismiss('active_one');
        if (res?.status == true) {

          this.brandList = res?.data;
          this.brandList = this.brandList.reverse();
         this.getAllotStoreToAssignStaff();

        } else if (res?.msg == 'Session Expired') {
   this.share.presentToast("Session Expired...")
          const pass = await this.share.enterPassKey();

          if (pass === true) {

            // Retry API with new session key
            this.getBrandList(loader);
              

          }
        }
      },

      (error: any) => {}

    );

  }, 0);
}
  getListByBrand() {
    console.log('getListByBrand', this.selectedBrand);
    this.getTractorList(true);
  }
  staffDetails: any;

  getTractorList(loader: any = false) {
    // let staffDetails: any = this.share.get_staff();
    // this.staffDetails = JSON.parse(staffDetails);

    // let obj = {
    //   operate: this.staffDetails?.staffCode,
    //   isLive: true,
    //   brandId: this.selectedBrand,
    // };
    // if (loader) {
    //   this.share.showLoading('Loading...');
    // }
    // this.alltractorList = [];
    // this.api.postapi('getTractorListBranchWise', obj).subscribe(
    //   (res: any) => {
    //     this.alltractorList = res.data;


    //     this.share?.spinner?.dismiss('active_two');
    //     this.backupList = res.data;
    //   },
    //   (error: any) => {},
    // );
  }
  async searchTractor() {
    const modal = await this.modalCtrl.create({
      component: SearchTractorWithTfCodeComponent,
      componentProps: {
        buttonArray: this.buttonArray,
        listColorClass: this.listColorClass,
        keyList: this.keyList,
        searchFilter: this.search,
        searchKey: 'registractionNo',
        obj: { optionsUploadButtonArray: [] },
      },
      cssClass: 'midium-model',
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    console.log('role', role);

    if (role === 'confirm') {
    }
  }
  async viewImage(tractor: any) {
    // const modal = await this.modalCtrl.create({
    //   component: ImageViewerComponent,
    //   componentProps: {
    //     tarctor_id: tractor.id,
    //   },
    // });
    // await modal.present();
    // const { data, role } = await modal.onWillDismiss();
    // console.log('role', role);
    // if (role === 'confirm') {
    // }
  }
  // async viewTractorDashboard(tractor: any) {
  //   const modal = await this.modalCtrl.create({
  //     component: TractorDashboardComponent,
  //     componentProps: {
  //       tractorDetails: tractor,
  //     },
  //   });
  //   await modal.present();
  //   const { data, role } = await modal.onWillDismiss();
  //   console.log('role', role);

  //   this.getTractorList();
  // }
  backupList: any = [];

  backToList() {
    this.router.navigate(['/operational/all-tractor-management']);
  }
}
