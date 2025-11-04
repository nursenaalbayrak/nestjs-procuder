import { Module } from '@nestjs/common';
import { ProducerService } from './producer.service';
import { AppController } from './app.controller';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [ProducerService],
})
export class AppModule {}
