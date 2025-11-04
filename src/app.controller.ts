

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { lastValueFrom } from 'rxjs'; 

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return 'Producer Ready.';
  }
  
 
  @Get('trigger-event')
  triggerEvent() {
    this.appService.sendUserCreatedEvent({ 
      name: 'Nursena Albayrak', 
      email: 'nursena@example.com' 
    }).subscribe(); 
    return 'User Created Event triggered.';
  }

 
  @Get('trigger-message')
  async triggerMessage() {
    const numbers = [10, 20, 30, 5];
    
    
    const result = await lastValueFrom(this.appService.sendSumRequest(numbers));
    
    return {
      request: `Sum of [${numbers.join(', ')}]`,
      response: `Result from Consumer: ${result}`,
      type: 'MessagePattern (Request-Response)'
    };
  }
}