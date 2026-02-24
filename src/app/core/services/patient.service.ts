import { Injectable } from '@angular/core';
import { MOCK_PATIENTS } from '@mocks';
import { patientRequest } from 'src/app/features/private/models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor() { }
  createPatient(patientData: patientRequest) {
    const newPatient = {
      id:Math.floor(Math.random() * 1000), 
      prenom: patientData.prenom,
      nom: patientData.nom,
      dateNaissance: patientData.dateNaissance,
      sexe: patientData.sexe,
      adresse: patientData.adresse,
      telephone: patientData.telephone,
      email: patientData.email,
      password: patientData.password,
      allergies: patientData.allergies,
      antecedents: patientData.antecedents
    };
    MOCK_PATIENTS.push(newPatient);
    console.log('Patient data to create:', patientData);
    // Appel à l'API pour créer le patient
  }
}
