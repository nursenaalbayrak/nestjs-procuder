// src/app.controller.ts (nestjs-procuder)

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { lastValueFrom } from 'rxjs'; // Observable yanıtı işlemek için

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return 'Producer Ready.';
  }
  
  // HTTP isteği ile EventPattern'ı tetikle
  @Get('trigger-event')
  triggerEvent() {
    this.appService.sendUserCreatedEvent({ 
      name: 'Nursena Albayrak', 
      email: 'nursena@example.com' 
    }).subscribe(); // emit Observable döndüğü için subscribe() ile tetiklemeliyiz
    
    return 'User Created Event triggered.';
  }

  // HTTP isteği ile MessagePattern'ı tetikle ve yanıtı bekle
  @Get('trigger-message')
  async triggerMessage() {
    const numbers = [10, 20, 30, 5];
    
    // send Observable döndüğü için yanıtı almak için await lastValueFrom() kullanıyoruz.
    const result = await lastValueFrom(this.appService.sendSumRequest(numbers));
    
    return {
      request: `Sum of [${numbers.join(', ')}]`,
      response: `Result from Consumer: ${result}`,
      type: 'MessagePattern (Request-Response)'
    };
  }
}