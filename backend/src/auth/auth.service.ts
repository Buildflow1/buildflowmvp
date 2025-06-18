import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async validateUser(username: string, pass: string): Promise<any> {
    // For now, this is a basic check using dummy data.
    // In a real application, you would look up the user by username
    // and compare the hashed password.
    const user = this.usersService.findOneByUsername(username); // Assuming a method like findOneByUsername exists in UsersService
    if (user && user.password === pass) { // Dummy password check
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}