import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],  // ← Important pour ngModel
  templateUrl: './formulaire-contact.html',
  styleUrl: './formulaire-contact.css',
})
export class FormulaireContact {
  
  // 1. Déclarer l'événement qui sera émis
  @Output() contactAjoute = new EventEmitter<Contact>();
  
  // 2. Propriétés liées au formulaire
  nom: string = '';
  email: string = '';
  score: number = 10;
  role: 'admin' | 'user' | 'guest' = 'user';
  
  // 3. Méthode appelée lors de la soumission
  onSubmit(): void {
    // Créer un nouveau contact
    const nouveauContact: Contact = {
      nom: this.nom,
      email: this.email,
      actif: true,
      score: this.score,
      role: this.role
    };
    
    // Émettre le contact vers le parent (App)
    this.contactAjoute.emit(nouveauContact);
    
    // Réinitialiser le formulaire
    this.nom = '';
    this.email = '';
    this.score = 10;
    this.role = 'user';
  }
}