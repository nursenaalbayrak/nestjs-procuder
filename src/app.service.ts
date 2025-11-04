// src/app.service.ts (nestjs-procuder)

import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AppService {
  constructor(
    // ⚠️ Tanımladığımız token ile ClientProxy'i enjekte et
    @Inject('USER_SERVICE_RMQ') private readonly client: ClientProxy,
  ) {}

  // 1. EventPattern Gönderme (Tek yönlü - Fire and Forget)
  // Consumer'da @EventPattern('user_created') ile karşılanır.
  sendUserCreatedEvent(user: { name: string; email: string }) {
    console.log('Consumer\'a Event (user_created) gönderiliyor...');
    // .emit() kullanıldığında Consumer'dan yanıt beklenmez.
    return this.client.emit('user_created', user); 
  }

  // 2. MessagePattern Gönderme (İki yönlü - Request-Response)
  // Consumer'da @MessagePattern('sum_request') ile karşılanır.
  sendSumRequest(numbers: number[]) {
    console.log('Consumer\'a Message (sum_request) isteği gönderiliyor...');
    // .send() kullanıldığında Consumer'dan bir yanıt beklenir (Observable olarak döner).
    return this.client.send<number, number[]>('sum_request', numbers);
  }
}