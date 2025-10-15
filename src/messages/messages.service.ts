import { Injectable } from '@nestjs/common';

@Injectable()
export class MessagesService {
  findAll() {
    return [
      { id: 1, sender: 'Admin', text: 'Your account is verified.' },
    ];
  }
}
