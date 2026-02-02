import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QrCodeComponent } from 'ng-qrcode';
import { NgxMaskDirective } from 'ngx-mask';
import { TruncatePipe } from '../../pips/truncate-pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [QrCodeComponent, FormsModule, NgxMaskDirective, TitleCasePipe, CurrencyPipe, DatePipe, TruncatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  showQrCode: string = 'https://www.google.com'
  QrCodeWidth: any = 300;
  citizenId: string = '';

  amount = 123.45;
  company = 'acme corporation';
  purchasedOn = '2024-07-08';
  sampieContent = 'Tatsunoko Production บริษัทอนิเมะ ที่ตั้งขึ้นมาตั้งแต่เดือนตุลาคม 1962 นิยมเรียกในชื่อย่อๆ ว่า Tatsunoko Pro หรือ Tatsunoko ก่อตั้งโดย 3 พี่น้อง โยชิดะ ทัตสึโนะ, โยชิดะ เคนจิ และ โยชิดะ เคนจิ และ โยชิดะ โทโยฮารุ (คุริ อิปเปย์) ถือเป็นสตูดิโอเก่าแก่แห่งหนึ่งในญี่ปุ่นที่ยังมีผลงานจนถึงปัจจุบัน นอกจากผลิตอนิเมชั่นเองแล้ว ยังมีส่วนร่วมกับสตูดิโออื่น อย่างเป็นโปรดิวเซอร์หรือช่วยในการผลิต';
}
