import { Injectable } from '@nestjs/common';
import { User, UserRole } from '../../types'; // Importing from project root types.ts

@Injectable()
export class UsersService {
  private users: User[] = [
    // Placeholder in-memory user data
    {
      id: 'user1',
      name: 'מנהל פרויקט ראשי',
      role: UserRole.PROJECT_MANAGER,
      specialization: 'ניהול כללי',
      contactPhoneNumber: '050-1234567',
      availability: 'זמין',
      workHistory: [],
      profilePictureUrl: '',
    },
    {
      id: 'user2',
      name: 'מהנדס אתר',
      role: UserRole.ENGINEER,
      specialization: 'קונסטרוקציה',
      contactPhoneNumber: '052-9876543',
      availability: 'זמין',
      workHistory: [],
      profilePictureUrl: '',
    },
    {
      id: 'user3',
      name: 'מנהל עבודה חשמל',
      role: UserRole.ELECTRICIAN,
      specialization: 'חשמל מבנים',
      contactPhoneNumber: '054-1122334',
      availability: 'זמין',
      workHistory: [],
      profilePictureUrl: '',
    },
    {
      id: 'user4',
      name: 'אדריכלית ראשית',
      role: UserRole.ARCHITECT,
      specialization: 'תכנון ועיצוב',
      contactPhoneNumber: '050-5555555',
      availability: 'זמין',
      workHistory: [],
      profilePictureUrl: '',
    },
    {
      id: 'user5',
      name: 'יועץ בטיחות',
      role: UserRole.SAFETY_CONSULTANT,
      specialization: 'בטיחות בעבודה',
      contactPhoneNumber: '054-9988776',
      availability: 'זמין',
      workHistory: [],
      profilePictureUrl: '',
    },
  ];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  // In a real application, you would add methods for create, update, delete, etc.
}