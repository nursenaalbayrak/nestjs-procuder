// src/app.module.ts (nestjs-procuder)

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices'; // ClientsModule'ü import et

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE_RMQ', // ⚠️ Enjeksiyon için kullanacağımız token (isim)
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'], // ⚠️ RabbitMQ sunucusu adresi
          queue: 'user_operations_queue', // ⚠️ Consumer ile AYNI OLMALI
          queueOptions: {
            durable: false,
          },
        },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}