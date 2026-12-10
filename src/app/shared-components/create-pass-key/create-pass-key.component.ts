import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { finalize } from 'rxjs';
import { ApiService } from '../../api.service';
import { ShareService } from '../../share.service';

@Component({
  selector: 'app-create-pass-key',
  templateUrl: './create-pass-key.component.html',
  styleUrls: ['../add-cash-tractor/add-cash-tractor.component.scss'],
})
export class CreatePassKeyComponent implements OnInit {
  readonly headerActions = [{ icon: 'close-outline', type: 'CLOSE' }];
  form!: FormGroup;
  saving = false;

  constructor(
    private formBuilder: FormBuilder,
    private modalCtrl: ModalController,
    private api: ApiService,
    private share: ShareService
  ) {}

  ngOnInit() {
    this.form = this.formBuilder.group({
      password: new FormControl(null, Validators.required),
      passKey: new FormControl(null, Validators.required),
      confirmPassKey: new FormControl(null, Validators.required),
    });
  }

  save() {
    if (this.saving) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.share.presentToast('Complete all three fields.');
      return;
    }

    const { password, passKey, confirmPassKey } = this.form.getRawValue();
    if (passKey !== confirmPassKey) {
      this.share.presentToast('Pass keys do not match.');
      return;
    }

    this.saving = true;
    this.api.postapi('createPassKey', { password, passKey, confirmPassKey })
      .pipe(finalize(() => { this.saving = false; }))
      .subscribe({
        next: () => {
          this.share.presentToast('Pass key created.');
          void this.modalCtrl.dismiss(true, 'confirm');
        },
        error: () => this.share.presentToast('Unable to create the pass key. Please try again.'),
      });
  }

  dismiss() {
    if (!this.saving) void this.modalCtrl.dismiss();
  }
}
