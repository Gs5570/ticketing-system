import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirebaseApp } from '@angular/fire/app';
import { Firestore, collection, getDocs } from '@angular/fire/firestore';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('Application ezo sala to banda masolo');

  firestore = inject(Firestore);

  ngOnInit() {
    console.log('Firestore instance:', this.firestore); // ✅ should log Firestore object, not null & confirm firebase is connected. the Firestore object return will have information about your firebase project
  }

  constructor() {
    // initialize firebase
    const app = inject(FirebaseApp);
    console.log('Firebase App Initialized:', app.name);
  }
}
