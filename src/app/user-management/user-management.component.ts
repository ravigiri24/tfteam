import { Component, OnInit } from '@angular/core';
import { ShareService } from '../share.service';
import { AlertController, ModalController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { SelectRoleComponent } from './select-role/select-role.component';
import { ApiService } from '../api.service';
import { UpdatePasswordComponent } from './update-password/update-password.component';
import { SelectStoreComponent } from './select-store/select-store.component';
import { SelectRepairCenterComponent } from './select-repair-center/select-repair-center.component';
import { SelectSalesHeadCloneStaffComponent } from './select-sales-head-clone-staff/select-sales-head-clone-staff.component';
@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss'],
})
export class UserManagementComponent implements OnInit {
  constructor(
    private api: ApiService,
    private share: ShareService,
    public alertCtrl: AlertController,
    private router: Router,
    private activated: ActivatedRoute,
    private modalCtrl: ModalController,
  ) {
    activated.url.subscribe((res) => {
      console.log('res', res);
    });
  }
  staffDetails: any;
  ngOnInit() {
    let staffDetails: any = this.share.get_staff();
    console.log('staffDetails', staffDetails);
    this.staffDetails = JSON.parse(staffDetails);
  }
  setStateHeads() {
    if (
      this.staffDetails?.stateHeadCloneId == null ||
      this.staffDetails?.stateHeadCloneId == undefined
    ) {
      if (
        this.staffDetails?.isCloneToSalesHead == 1 &&
        this.staffDetails?.currentRole == 'SALES_HEAD'
      ) {
        this.setStateH(this.cloneStaffArray[0]);
      }
    } else {
      let staff = this.cloneStaffArray?.find(
        (f: any) => f.id == this.staffDetails.stateHeadCloneId,
      );
      if (staff) {
        this.selectedCloneStateHead = staff;
      }
    }
  }
  selectedCloneStateHead: any;
  setStateH(staff: any) {
    let user: any = this.share.get_staff();
    let userde = JSON.parse(user);
    userde.stateHeadCloneId = staff?.id;
    this.selectedCloneStateHead = staff;
    this.share.set_staff_detail_session(userde);
  }
  cloneStaffArray: any = [];
  cloneSalesHeads() {
    let clonesArray = JSON.parse(this.staffDetails?.sales_heads_id);
    console.log('cloneSalesHeads', clonesArray);
    this.cloneStaffArray = [];
    clonesArray?.forEach((id: any) => {
      this.getDataByID(id);
    });
  }
  storeData: any;
  getDataByID(id: any) {
    let obj = this.share.getDataByIdObj('staffdetails', 'id', id);

    this.api.postapi('getStaffById', obj).subscribe((res: any) => {
      this.cloneStaffArray.push(res?.data);
      console.log('cloneStaffArray', this.cloneStaffArray);
      this.setStateHeads();
      //  this.dismiss();
    });
  }
  selectedRepairCenter: any;
  ionViewWillEnter() {
    let staffDetails: any = this.share.get_staff();
    this.staffDetails = JSON.parse(staffDetails);
    this.repairCenterList = [];
    this.selectedRepairCenter = null;

    if (
      (this.staffDetails?.staff_role == 'REPAIR' ||
        this.staffDetails?.currentRole == 'REPAIR') &&
      this.staffDetails?.isRepairHead == 1
    ) {
      this.getRepairCenter();
    }

    if (this.staffDetails?.isCloneToSalesHead == 1) {
      this.cloneSalesHeads();
    }
    this.checkAuthenticationAndRoleList();
    // this.getTractorList();
  }
  repairCenterList: any = [];
  getRepairCenter() {
    let obj = this.share.getListObj('repairing_center', false, [], true);
    this.api.postapi('getList', obj).subscribe(
      (res: any) => {
        this.repairCenterList = res?.data;
        let find = this.repairCenterList.find(
          (f: any) => f.id == this.staffDetails?.repair_center,
        );
        this.selectedRepairCenter = find;
      },
      (error: any) => {},
    );
  }
  selected_store: any;
  checkAuthenticationAndRoleList() {
    let obj = {
      staff_id: this.staffDetails?.id,
    };
    this.share.showLoading('Getting Data');
    this.api.postapi('checkAuthenticationAndRoleList', obj).subscribe(
      (res: any) => {
        this.share.spinner.dismiss('active_three');

        if (res?.data?.status == false) {
          this.share.clearSession();
          this.share.presentToast('Invalid Access');
          this.router.navigate(['/login']);
        } else if (res?.data?.status == true) {
          if (res?.data?.data?.allotedStore?.length) {
            let selectedStore = this.share.get_sales_officer_store();
            if (selectedStore != null) {
              this.selected_store = JSON.parse(selectedStore);
            } else {
              this.share.set_sales_officer_store(
                JSON.stringify(res?.data?.data?.allotedStore[0]),
              );
              this.selected_store = res?.data?.data?.allotedStore[0];
            }

            this.share.set_sales_officer_storeList(
              JSON.stringify(res?.data?.data?.allotedStore),
            );
            this.share.setStoreSalesOfficer();
          }
          if (
            res?.data?.data?.staff_role == 'SALES_OFFICER' ||
            res?.data?.data?.staff_role == 'TERRITORY_MANAGER' ||
            res?.data?.data?.staff_role == 'SALES_HEAD'
          ) {
            this.share.setRolesForSalesOfficer(res?.data?.data?.staff_role);
          }
              if (  res?.data?.data?.staff_role == 'TERRITORY_MANAGER'){
            this.share.setRolesFortMAccount(res?.data?.data?.staff_role);
              }
        }
      },
      (error: any) => {},
    );
  }

  setStoreSalesOfficer() {
    let user: any = this.share.get_staff();
    let userde = JSON.parse(user);
    userde.storeId = this.selected_store?.store_id;
    this.share.set_staff_detail_session(userde);
  }
  async showAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Logout?',
      subHeader: '',
      message: 'Are You Sure',
      buttons: ['Cancel', 'Yes'],
    });
    await alert.present();
    const result = await alert.onDidDismiss();
    if (!result?.role) {
      this.share.clearSession();
      this.router.navigate(['/login']);
    }
    console.log(result);
  }
  async showRoleModel() {
    const modal = await this.modalCtrl.create({
      component: SelectRoleComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {},
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data && data?.isRoleChange) {
      console.log('data', data);
      let user: any = this.share.get_staff();
      let userde = JSON.parse(user);
      userde.currentRole = data?.selectedRole;
      this.share.set_staff_detail_session(userde);
      this.share.checkLogin();
    }
  }
  async showStoreList() {
    const modal = await this.modalCtrl.create({
      component: SelectStoreComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {},
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data && data?.isStoreChange) {
      this.selected_store = data?.selectedStore;
      this.share.set_sales_officer_store(JSON.stringify(data?.selectedStore));
      this.setStoreSalesOfficer();
    }
  }
  async showCloneList() {
    const modal = await this.modalCtrl.create({
      component: SelectSalesHeadCloneStaffComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        cloneStaffArray: this.cloneStaffArray,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data && data?.isStaffChange) {
      this.selectedCloneStateHead = data?.selected_clone_staff;
      this.setStateH(this.selectedCloneStateHead);
    }
  }
  async showRepairList() {
    const modal = await this.modalCtrl.create({
      component: SelectRepairCenterComponent,
      breakpoints: [0, 0.4, 1],
      initialBreakpoint: 0.4,
      cssClass: 'custom-modal',
      componentProps: {
        repairing_center: this.repairCenterList,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data && data?.isCenterChange) {
      this.selectedRepairCenter = data?.selectedRepair_center;
      let user: any = this.share.get_staff();
      let userde = JSON.parse(user);
      userde.repair_center = data?.selectedRepair_center?.id;
      this.share.set_staff_detail_session(userde);
    }
  }
  async updatePassword() {
    const modal = await this.modalCtrl.create({
      component: UpdatePasswordComponent,

      cssClass: 'custom-modal',
      componentProps: {
        staffDetails: this.staffDetails,
      },
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (data) {
      this.share.clearSession();
      this.share.presentToast('Updated Successfully,Please Re Login');
      this.router.navigate(['/login']);
    }
  }
}
