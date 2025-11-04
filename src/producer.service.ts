import { Injectable } from '@nestjs/common';
import { Client, ClientTCP, Transport } from '@nestjs/microservices';

@Injectable()
export class ProducerService {
  @Client({ transport: Transport.TCP, options: { host: 'localhost', port: 4000 } })
  client: ClientTCP;

  sendMessage(a: number, b: number) {
    return this.client.send('subtract_event', { a, b });
  }
}
