import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

type Student = {
  _id: string;
  nom: string;
  email: string;
};

type Course = {
  _id: string;
  intitule: string;
  capacite: number;
};

type Enrollment = {
  _id: string;
  etudiant: Student;
  cours: Course;
  date: string;
};

type StudentWithCourses = Student & {
  cours: Course[];
};

type CourseWithCount = Course & {
  nombreEtudiants: number;
};

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3003/api';

  loading = false;
  message = '';
  messageType: 'success' | 'error' | '' = '';

  etudiants: Student[] = [];
  cours: Course[] = [];
  inscriptions: Enrollment[] = [];
  etudiantsAvecCours: StudentWithCourses[] = [];
  coursAvecEffectif: CourseWithCount[] = [];
  etudiantsSansCours: Student[] = [];

  studentForm = {
    nom: '',
    email: '',
  };

  courseForm = {
    intitule: '',
    capacite: 1,
  };

  enrollmentForm = {
    etudiant: '',
    cours: '',
    date: new Date().toISOString().slice(0, 10),
  };

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData(): void {
    this.loading = true;

    forkJoin({
      etudiants: this.http.get<Student[]>(`${this.apiUrl}/etudiants`),
      cours: this.http.get<Course[]>(`${this.apiUrl}/cours`),
      inscriptions: this.http.get<Enrollment[]>(`${this.apiUrl}/inscriptions`),
      etudiantsAvecCours: this.http.get<StudentWithCourses[]>(
        `${this.apiUrl}/dashboard/students-with-courses`
      ),
      coursAvecEffectif: this.http.get<CourseWithCount[]>(
        `${this.apiUrl}/dashboard/courses-with-count`
      ),
      etudiantsSansCours: this.http.get<Student[]>(
        `${this.apiUrl}/dashboard/students-without-course`
      ),
    }).subscribe({
      next: (data) => {
        this.etudiants = data.etudiants;
        this.cours = data.cours;
        this.inscriptions = data.inscriptions;
        this.etudiantsAvecCours = data.etudiantsAvecCours;
        this.coursAvecEffectif = data.coursAvecEffectif;
        this.etudiantsSansCours = data.etudiantsSansCours;

        if (!this.enrollmentForm.etudiant && this.etudiants[0]) {
          this.enrollmentForm.etudiant = this.etudiants[0]._id;
        }

        if (!this.enrollmentForm.cours && this.cours[0]) {
          this.enrollmentForm.cours = this.cours[0]._id;
        }

        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.setMessage(error.error?.error || 'Impossible de charger les donnees.', 'error');
      },
    });
  }

  addStudent(): void {
    this.http.post(`${this.apiUrl}/etudiants`, this.studentForm).subscribe({
      next: () => {
        this.studentForm = { nom: '', email: '' };
        this.setMessage('Etudiant ajoute avec succes.', 'success');
        this.refreshData();
      },
      error: (error) => {
        this.setMessage(error.error?.error || "Impossible d'ajouter l'etudiant.", 'error');
      },
    });
  }

  addCourse(): void {
    this.http.post(`${this.apiUrl}/cours`, this.courseForm).subscribe({
      next: () => {
        this.courseForm = { intitule: '', capacite: 1 };
        this.setMessage('Cours ajoute avec succes.', 'success');
        this.refreshData();
      },
      error: (error) => {
        this.setMessage(error.error?.error || "Impossible d'ajouter le cours.", 'error');
      },
    });
  }

  addEnrollment(): void {
    this.http.post(`${this.apiUrl}/inscriptions`, this.enrollmentForm).subscribe({
      next: () => {
        this.enrollmentForm = {
          etudiant: this.enrollmentForm.etudiant,
          cours: this.enrollmentForm.cours,
          date: new Date().toISOString().slice(0, 10),
        };
        this.setMessage('Inscription ajoutee avec succes.', 'success');
        this.refreshData();
      },
      error: (error) => {
        this.setMessage(error.error?.error || "Impossible d'ajouter l'inscription.", 'error');
      },
    });
  }

  deleteStudent(studentId: string): void {
    this.http.delete(`${this.apiUrl}/etudiants/${studentId}/with-inscriptions`).subscribe({
      next: () => {
        this.setMessage("Etudiant et inscriptions associees supprimes.", 'success');
        this.refreshData();
      },
      error: (error) => {
        this.setMessage(error.error?.error || "Impossible de supprimer l'etudiant.", 'error');
      },
    });
  }

  private setMessage(text: string, type: 'success' | 'error'): void {
    this.message = text;
    this.messageType = type;
  }
}
