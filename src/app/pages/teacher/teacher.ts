import { Component, OnInit } from '@angular/core';
import { teacherclass, teacherMockup } from '../../class/teacher_class';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

// สมมติว่าไฟล์ service อยู่ที่ path นี้ (ต้องแก้ให้ตรงกับของคุณ)
// import { TeacherService } from '../../services/teacher.service'; 

@Component({
  selector: 'app-teacher',
  standalone: true, // เพิ่มไว้เพื่อให้รองรับ Angular รุ่นใหม่
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css',
})
export class Teacher implements OnInit {

  teacher: teacherclass = new teacherclass();
  teachers: teacherclass[] = [];
  teacherForm!: FormGroup;
  logic: boolean = true;

  // หากคุณยังไม่ได้สร้าง TeacherService ให้ลบ "private teacherService: TeacherService," ออก
  constructor(private formBuilder: FormBuilder) {
    this.teacher.teacherId = '001';
    this.teacher.teacherName = 'wacharapong';
    this.teacher.departMent = 'SE';
    this.teacher.teacherPiclure = 'https://dummyimage.com/400x300/000/fff&text=teacher';
    
    // เรียกใช้ฟังก์ชันที่ประกาศไว้ด้านล่าง
    this.createFormControl(); 
  }

  ngOnInit(): void {
    this.teachers = teacherMockup;
  }

  public table(): void {
    this.logic = true;
  }

  public card(): void {
    this.logic = false;
  }

  public onSubmit(): void {
    if (this.teacherForm.valid) {
      console.log('Form Submitted:', this.teacherForm.value);
    } else {
      this.teacherForm.markAllAsTouched();
    }
  }

  private createFormControl(): void {
    // กำหนดโครงสร้าง Form
    this.teacherForm = this.formBuilder.group({
      teacherIdFromControl: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      teacherNameFromControl: ['', [Validators.required, Validators.minLength(5)]],
      deparmentFormControl: ['', [Validators.required]],
      teacherPictureFormControl: ['', Validators.required]
    });
  }

  public isInvalid(controlName: string): boolean {
    const control = this.teacherForm.get(controlName);
    // คืนค่า true ถ้า invalid และถูกสัมผัสแล้ว
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

} // <--- ต้องปิดปีกกาตรงนี้เท่านั้น เพื่อให้ฟังก์ชันทั้งหมดอยู่ในคลาส