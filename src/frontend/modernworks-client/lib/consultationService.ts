import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export interface ConsultationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  message?: string;
}

export const saveConsultationData = async (data: ConsultationData) => {
  try {
    const docRef = await addDoc(collection(db, 'consultations'), {
      ...data,
      createdAt: serverTimestamp(),
      status: 'pending'
    });
    
    console.log('Consultation saved with ID: ', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error saving consultation: ', error);
    return { success: false, error: error };
  }
};
