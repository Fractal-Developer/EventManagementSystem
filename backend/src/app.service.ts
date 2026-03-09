import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  data: [{ email: string, password: string, token: string }] = [{ email: 'user@example.com', password: 'password123', token: '1234' }];

  getHello(): string {
    return 'Hello World from backend!';
  }

  getEvents(): string {
    return JSON.stringify(this.data);
  }

  getEventsId(id: string): string {
    return `Events endpoint is working! ID: ${id}`;
  }

  async login(dto: { email: string, password: string }): Promise<{ token: string }> {
    console.log('Login получил данные: ', dto);
    // this.data.push({...dto, token: '1234'});
    // console.log('Login данные: ', this.data);
    // return {token: '1234'};
    return await new Promise((resolve) => {
      setTimeout(() => {
        this.data.push({ ...dto, token: '1234' });
        console.log('Login данные: ', this.data);
        resolve({ token: '1234' });
      }, 800); // 1000-2000ms
    })
  }

  async register(dto: { name: string, email: string, password: string }): Promise<{ token: string }> {
    console.log('Register получил данные: ', dto);
    const userId = this.data.find(user => user.email === dto.email);

    // 409 Conflict
    if (userId) {
      throw new ConflictException('User with this email already exists');;
    }
    
    const token = `test-token-${Date.now()}`;
    return await new Promise((resolve) => {
      setTimeout(() => {
        this.data.push({ ...dto, token });
        console.log('Register данные: ', this.data);
        resolve({ token });
      }, 800); 
    });
  }
}
