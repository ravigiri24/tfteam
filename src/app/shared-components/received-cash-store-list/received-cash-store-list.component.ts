import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ApiService } from '../../api.service';
import { ShareService } from '../../share.service';
import { ReceivedCashStoreComponent } from '../received-cash-store/received-cash-store.component';

@Component({
  selector: 'app-received-cash-store-list',
  templateUrl: './received-cash-store-list.component.html',
  styleUrls: ['./received-cash-store-list.component.scss'],
})
export class ReceivedCashStoreListComponent implements OnInit {
  @Input() tractorDetails: ReceivedCashStoreComponent['tractorDetails'];
  readonly headerActions = [{ icon: 'close-outline', type: 'CLOSE' }];
  payments: any[] = [];
  total = 0;
  loading = false;
  error = '';
  changed = false;

  constructor(
    private modalCtrl: ModalController,
    private api: ApiService,
    private share: ShareService,
  ) {}

  ngOnInit() {
    this.getCashList();
  }

  getCashList() {
    if (!this.tractorDetails?.id) {
      this.error = 'Tractor ID is missing.';
      return;
    }
    this.loading = true;
    this.error = '';
    const obj = {
      tractor_id: this.tractorDetails.id,
      session_key: this.share.getAuthorizationSession(),
    };
    this.api.postapi('getTractorReceivedPaymentListSession', obj).subscribe({
      next: async (res: any) => {
        this.loading = false;
        if (res?.status == true) {
          this.payments = Array.isArray(res.data) ? res.data : [];
          this.total = this.payments.reduce((sum, item) => sum + Number(item.received_amount || 0), 0);
        } else if (res?.msg == 'Session Expired') {
          this.error = 'Session expired.';
          this.share.presentToast('Session Expired...');
          const pass = await this.share.enterPassKey();
          if (pass === true) this.getCashList();
        } else {
          this.error = res?.msg || 'Unable to load payments.';
        }
      },
      error: () => {
        this.loading = false;
        this.error = 'Unable to load payments.';
      },
    });
  }

  async receive() {
    const modal = await this.modalCtrl.create({
      component: ReceivedCashStoreComponent,
      cssClass: 'custom-modal',
      componentProps: { tractorDetails: this.tractorDetails },
      backdropDismiss: false,
    });
    await modal.present();
    const { role } = await modal.onDidDismiss();
    if (role === 'confirm') {
      this.changed = true;
      this.getCashList();
    }
  }

  dismiss() {
    return this.modalCtrl.dismiss(undefined, this.changed ? 'confirm' : 'cancel');
  }
}
