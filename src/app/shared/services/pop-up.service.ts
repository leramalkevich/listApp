import {Injectable, signal} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PopUpService {
  showPopUp = signal(false);
  clientPopUpData = signal({
    id: 0,
    name: '',
    email: '',
    active: false
  });

  constructor() { }
}
