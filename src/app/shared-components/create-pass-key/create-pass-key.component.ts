import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { IonInput, ModalController } from '@ionic/angular';
import { ApiService } from '../../api.service';
import { ShareService } from '../../share.service';

@Component({
  selector: 'app-create-pass-key',
  templateUrl: './create-pass-key.component.html',
  styleUrls: ['../add-cash-tractor/add-cash-tractor.component.scss', '../passkey.scss'],
})
export class CreatePassKeyComponent implements OnInit {
  @Input() embedded = false;
  @Output() finished = new EventEmitter<boolean>();
  form!: FormGroup;
  saving = false;
  saveError = '';

  constructor(
    private formBuilder: FormBuilder,
    private modalCtrl: ModalController,
    private api: ApiService,
    private share: ShareService
  ) {}
staffDetails:any
  ngOnInit() {
     let getStaffDetail: any = this.share.get_staff();
    this.staffDetails= JSON.parse(getStaffDetail);
    const passKeyValidators = [Validators.required, Validators.pattern(/^\d{6}$/)];
    this.form = this.formBuilder.group({
      password: new FormControl(null, Validators.required),
      passKey: new FormControl('', { nonNullable: true, validators: passKeyValidators }),
      confirmPassKey: new FormControl('', { nonNullable: true, validators: passKeyValidators }),
    });
  }

  keepPassKeyDigits(input: IonInput, field: 'passKey' | 'confirmPassKey') {
    const value = String(input.value ?? '');
    const digits = value.replace(/\D/g, '');
    if (digits !== value) {
      input.value = digits;
      this.form.controls[field].setValue(digits);
    }
  }

  save() {
    if (this.saving) return;
    this.saveError = '';
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const { password, passKey, confirmPassKey } = this.form.getRawValue();
    if (passKey !== confirmPassKey) return;

    this.saving = true;
    let operate=this.staffDetails?.staffCode
    let staff_id=this.staffDetails?.id
    const obj = { password, passKey, confirmPassKey,operate,staff_id };
    this.api.postapi('createPassKey', obj).subscribe(
      (res: any) => {
        this.saving = false;
        if (res?.status) {
          this.share.presentToast('Pass key created.');
          void this.dismiss(true);
        } else {
          this.showSaveError(res);
        }
      },
      (error: any) => {
        this.saving = false;
        this.showSaveError(error?.error);
      },
    );
  }

  private showSaveError(response: { msg?: unknown; message?: unknown } | null) {
    const message = [response?.msg, response?.message].find(
      (value): value is string => typeof value === 'string' && !!value.trim()
    );
    this.saveError = message || 'Unable to create the pass key. Please try again.';
    void this.share.presentToast(this.saveError, 'top');
  }

  async dismiss(saved = false) {
    if (this.saving) return;
    if (this.embedded) {
      this.finished.emit(saved);
    } else if (saved) {
      await this.modalCtrl.dismiss(true, 'confirm');
    } else {
      await this.modalCtrl.dismiss();
    }
  }
}
