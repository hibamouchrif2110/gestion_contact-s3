import { Component, signal,OnInit,ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ListeContacts } from './liste-contacts/liste-contacts';
import { ContactService } from './contact';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { StatsContacts } from './stats-contacts/stats-contacts';
import { Contact } from './contact.interface';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ListeContacts,FormulaireContact,StatsContacts],
  template:`<h1>📈 Gestionnaire de Contacts Angular 20</h1>
<!-- Statistiques en haut -->
<app-stats-contacts></app-stats-contacts>
<!-- Formulaire d'ajout -->

<!-- Liste des contacts -->
<app-liste-contacts></app-liste-contacts>`,
  styleUrl:'./app.css'})
export class App implements OnInit{
  @ViewChild('listeContacts') listeContacts!: ListeContacts;
  constructor(private contactService: ContactService){}
ngOnInit(): void {
console.log('App initialisée. Contacts :', this.contactService.getAll().length);
}
onContactAjoute(contact: Contact): void {
this.contactService.ajouter(contact);
 if (this.listeContacts) {
      this.listeContacts.chargerContacts();
    }
}
}
