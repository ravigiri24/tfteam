import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { ApiService } from '../../api.service';
import { ShareService } from '../../share.service';

@Component({
  selector: 'app-received-cash-store',
  templateUrl: './received-cash-store.component.html',
  styleUrls: ['../add-cash-tractor/add-cash-tractor.component.scss'],
})
export class ReceivedCashStoreComponent implements OnInit {
  @Input() tractorDetails?: any;

  readonly headerActions = [{ icon: 'close-outline', type: 'CLOSE' }];
  readonly form = new FormGroup({
    tractor_id: new FormControl<number | null>(null, Validators.required),
    store_id: new FormControl<number | null>(null, Validators.required),
    punchBy: new FormControl<number | null>(null, Validators.required),
    customerName: new FormControl('', Validators.maxLength(100)),
    mobileNo: new FormControl('', Validators.pattern(/^\d{10}$/)),
    received_amount: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    payment_mode: new FormControl('', Validators.required),
    payment_type: new FormControl('', Validators.required),
    receiving_date: new FormControl('', Validators.required),

    received_by: new FormControl<number | null>(null, Validators.required),
    remarks: new FormControl('', [Validators.required, Validators.pattern(/\S/)]),
    paymentDetail: new FormControl(''),
  });
  staff: { id: number; name: string }[] = [];
  loadingStaff = false;
  saving = false;
  saveError = '';

  constructor(
    private api: ApiService,
    private share: ShareService,
    private modal: ModalController
  ) {}

  ngOnInit() {
    const tractor = this.tractorDetails;
    let staffDetails: any = this.share.get_staff();

    let staffDetailsDetail = JSON.parse(staffDetails);
    this.form.patchValue({
      tractor_id: Number(tractor?.id) || null,
      store_id: Number(tractor?.store_id || tractor?.tractordetailadmin?.wareHouseLocation) || null,
      punchBy: Number(staffDetailsDetail?.id) || null,

    });
    this.loadStaff();
  }

  loadStaff() {
    this.loadingStaff = true;
    const staffDetails = JSON.parse(this.share.get_staff() || 'null');
    const request = {
      ...this.share.getListObj('staffList', false, [], true),
      staff_role: 'SALES_OFFICER',
      state_id: staffDetails?.allotedState,
    };
    this.api.postapi('getStaffListRoleWise', request).subscribe({
      next: (res: any) => {
        this.loadingStaff = false;
        if (Array.isArray(res?.data)) {
          this.staff = res.data
            .filter((person: any) => Number(person?.id) > 0)
            .map((person: any) => ({ id: Number(person.id), name: person.name }));
        }
      },
      error: () => { this.loadingStaff = false; },
    });
  }

  save() {
    if (this.saving) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.saving = true;
    this.saveError = '';
    const objVal = this.form.getRawValue();
    objVal.received_amount = Number(objVal.received_amount);
    const obj = {
      ...objVal,
      session_key: this.share.getAuthorizationSession(),
    };

    this.api.postapi('receiveTractorPaymentSession', obj).subscribe(
      async (res: any) => {
        this.saving = false;
        if (res?.status == true) {
          this.modal.dismiss(res.rowData ?? objVal, 'confirm');
          this.share.presentToast('Payment saved.');
        } else if (res?.msg == 'Session Expired') {
          this.share.presentToast('Session Expired...');
          const pass = await this.share.enterPassKey();
          if (pass === true) {
            this.save();
          }
        } else {
          this.saveError = res?.msg || 'Unable to save the payment.';
        }
      },
      (error: any) => {
        this.saving = false;
        this.saveError = error?.error?.msg || 'Unable to save the payment. Please try again.';
      }
    );
  }

  dismiss() {
    if (!this.saving) void this.modal.dismiss(undefined, 'cancel');
  }
}
