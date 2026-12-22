import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, IonInput, ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { ApiService } from '../../api.service';
import { ShareService } from '../../share.service';
@Component({
  selector: 'app-enter-passkey',
  templateUrl: './enter-passkey.component.html',
  styles: [
    '.passkey-body .cash-input-block { padding-bottom: 0; }',
    '.passkey-error { min-height: 24px; display: flow-root; }',
    '.forgot-button { display: block; margin: 0 0 14px auto; }',
  ],
  styleUrls: ['../add-cash-tractor/add-cash-tractor.component.scss', '../passkey.scss'],
})
export class EnterPasskeyComponent implements OnInit, OnDestroy {
  readonly form = new FormGroup({
    passKey: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{6}$/)],
    }),
  });
  private readonly requests = new Subscription();
  passKeyExists = false;
  verifying = false;
  creatingPassKey = false;

  constructor(
    private modalCtrl: ModalController,
    private api: ApiService,
    private share: ShareService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}
staffDetails:any
  ngOnInit() {
       let getStaffDetail: any = this.share.get_staff();
    this.staffDetails= JSON.parse(getStaffDetail);
        let operate=this.staffDetails?.staffCode
    let staff_id=this.staffDetails?.id
    this.checkPassKey();
  }

  createPassKey() {
    if (!this.verifying) this.creatingPassKey = true;
  }

  finishCreation(saved: boolean) {
    this.creatingPassKey = false;
    if (saved) {
      this.form.reset();
      this.checkPassKey();
    }
  }

  private checkPassKey() {
    const staff = JSON.parse(this.share.get_staff() ?? 'null');
    const request = this.api.postapi('isPassKeyExist', { staff_id: staff?.id }).subscribe(
      (res: any) => {
        this.passKeyExists = res?.status === true;
        if (!this.passKeyExists) this.createPassKey();
      },
      () => this.showLookupError(),
    );
    this.requests.add(request);
  }

  keepPassKeyDigits(input: IonInput) {
    const value = String(input.value ?? '');
    const digits = value.replace(/\D/g, '');
    if (digits !== value) {
      input.value = digits;
      this.form.controls.passKey.setValue(digits);
    }
  }

  confirm() {
    this.form.markAllAsTouched();
if(this.form.valid){

    this.verifying = true;
    const obj :any= this.form.getRawValue();
    obj.staff_id=this.staffDetails?.id
    const request = this.api.postapi('checkPassKey', obj).subscribe(
        (res: { data?: boolean; status?: boolean }) => {
          this.verifying = false;
          if (res?.status==true) {
            localStorage.setItem(
  'authorizationSession',
  JSON.stringify(res.data)
);
          this.modalCtrl.dismiss('PASS', 'confirm');
          } else {
            this.share.presentToast('Pass key verification failed.');
          }
        },
        () => {
          this.verifying = false;
          this.share.presentToast('Unable to verify the pass key. Please try again.');
        },
    );
  }else{
          this.share.presentToast('Please Enter Passkey');
  }
  
  }

  ngOnDestroy() {
    this.requests.unsubscribe();
  }

  async confirmLogout() {
    if (this.verifying || this.creatingPassKey) return;

    const alert = await this.alertCtrl.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to log out?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Logout', role: 'confirm' },
      ],
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    if (role === 'confirm') {
      await this.logout();
    }
  }

  async logout() {
    if (this.verifying || this.creatingPassKey) return;

    this.requests.unsubscribe();
   this.share.clearSession();
     await this.modalCtrl.dismiss(undefined, 'logout');
      this.router.navigate(['/login']);
  }

  private showLookupError() {
    this.share.presentToast('Unable to check whether a pass key exists. Please reopen the popup to try again.');
  }
}
