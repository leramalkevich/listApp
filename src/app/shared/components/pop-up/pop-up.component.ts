import {Component, effect} from '@angular/core';
import {ClientType} from '../../../../types/client.type';
import {CommonModule} from '@angular/common';
import {PopUpService} from '../../services/pop-up.service';

@Component({
  selector: 'pop-up',
  imports: [CommonModule],
  templateUrl: './pop-up.component.html',
  styleUrl: './pop-up.component.scss'
})
export class PopUpComponent {
  isShown:boolean = false;
  client: ClientType = {
    id: 0,
    name: '',
    email: '',
    active: false
  }
  constructor(private popUpService:PopUpService) {
    effect(()=>{
      this.isShown = this.popUpService.showPopUp();
      this.client = this.popUpService.clientPopUpData();
    })
  }
  closePopUp(){
    this.popUpService.showPopUp.set(false);
    this.popUpService.clientPopUpData.set( {
      id: 0,
      name: '',
      email: '',
      active: false
    });
  }

}
