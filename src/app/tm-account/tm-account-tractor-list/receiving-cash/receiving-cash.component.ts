import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-receiving-cash',
  templateUrl: './receiving-cash.component.html',
  styleUrls: ['../../../shared-components/add-cash-tractor/add-cash-tractor.component.scss'],
})
export class ReceivingCashComponent implements OnInit {
  @Input() tractorDetails?: {
    id?: string | number;
    registractionNo?: string;
    tractordetailadmin?: { wareHouseLocation?: string | number };
  };

  readonly headerActions = [{ icon: 'close-outline', type: 'CLOSE' }];
  cashForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private modalController: ModalController
  ) {}

  ngOnInit() {
    this.initializeCashForm();
  }

  initializeCashForm() {
    this.cashForm = this.formBuilder.group({
      tractor_id: new FormControl(this.tractorDetails?.id ?? null, Validators.required),
      store_id: new FormControl(this.tractorDetails?.tractordetailadmin?.wareHouseLocation ?? null, Validators.required),
      customer_name: new FormControl(null),
      customer_mobile: new FormControl(null),
      receiving_type: new FormControl(null, Validators.required),
      received_date: new FormControl(null, Validators.required),
      payment_mode: new FormControl(null, Validators.required),
      paymentDetail: new FormControl(null, Validators.required),
      cash_amount: new FormControl(null, Validators.required),
      remark: new FormControl(null),
    });
  }

  async save() {
    this.cashForm.markAllAsTouched();
    if (this.cashForm.valid) {
      await this.modalController.dismiss(this.cashForm.getRawValue(), 'confirm');
    }
  }

  dismiss() {
    return this.modalController.dismiss();
  }
}
