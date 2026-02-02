import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Student } from './pages/student/student';
import { Teacher } from './pages/teacher/teacher';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'student', component: Student},
    {path: 'teacher', component: Teacher},
    {path: '', redirectTo: '/home', pathMatch: 'full'}
];
