import {Injectable, signal} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {
  getClientsList() {
    return [
      {
        id: 1,
        name: 'Adam Wallis',
        email: 'adam@gmail.com',
        active: true
      },
      {
        id: 2,
        name: 'Jerome Mullen',
        email: 'neque@outlook.edu',
        active: true
      },
      {
        id: 3,
        name: 'Dane Strickland',
        email: 'mauris@yahoo.com',
        active: false
      },
      {
        id: 4,
        name: 'Ifeoma Bowers',
        email: 'tincidunt.adipiscing@icloud.org',
        active: true
      },
      {
        id: 5,
        name: 'Tanya Bender',
        email: 'hendrerit.a@icloud.com',
        active: false
      },
      {
        id: 6,
        name: 'Brielle Harrington',
        email: 'lectus.a@yahoo.couk',
        active: true
      }
    ]
  }
  clients = signal(this.getClientsList());

  constructor() {
  }
}
