import {Component, ElementRef, HostListener, OnInit, ViewChild} from '@angular/core';
import {ClientsService} from '../../shared/services/clients.service';
import {ClientType} from '../../../types/client.type';
import {CommonModule} from '@angular/common';
import {PopUpComponent} from '../../shared/components/pop-up/pop-up.component';
import {PopUpService} from '../../shared/services/pop-up.service';

@Component({
  selector: 'main',
  imports: [CommonModule, PopUpComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit{
  clients:ClientType[]=[];
  shownOnlyActive:boolean=false;
  shownOnlyUnActive:boolean=false;
  @ViewChild('searchingBlock')searchingBlock!:ElementRef;
  @ViewChild('inputElement')inputElement!:ElementRef;
  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (!this.searchingBlock?.nativeElement.contains(event.target)) {
      this.inputElement.nativeElement.value = '';
    }
  }
  constructor(private clientsService: ClientsService, private popUpService:PopUpService) {
  }
  ngOnInit() {
    this.clients = this.clientsService.clients();
  }
  showEmail(client:ClientType){
    if (client) {
      this.popUpService.clientPopUpData.set(client);
      this.popUpService.showPopUp.set(true);
    }
  }
  onlyActive(){
    if (this.shownOnlyUnActive) {
      this.shownOnlyUnActive = false;
      this.clients = this.clientsService.clients();
    }
    this.shownOnlyActive = !this.shownOnlyActive;
    if (this.shownOnlyActive) {
      let activeUsers = this.clients.filter(items=>items.active);
      if (activeUsers) {
        this.clients = activeUsers;
      }
    } else {
      this.clients = this.clientsService.clients();
    }
  }
  onlyUnActive(){
    if (this.shownOnlyActive) {
      this.shownOnlyActive = false;
      this.clients = this.clientsService.clients();
    }
    this.shownOnlyUnActive = !this.shownOnlyUnActive;
    if (this.shownOnlyUnActive) {
      let activeUsers = this.clients.filter(items=>!items.active);
      if (activeUsers) {
        this.clients = activeUsers;
      }
    } else {
      this.clients = this.clientsService.clients();
    }
  }
  onInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    inputElement.value = inputElement.value.replace(/\d/g, '');
  }
  findClient(value:string) {
    if (value) {
      let result = this.clients.filter(item=>item.name.toLowerCase().includes(value.toLowerCase()));
      if (result) {
        this.clients = result;
      }
    }
  }
  resetSearch(){
    this.inputElement.nativeElement.value = '';
    this.clients = this.clientsService.clients();
  }
}
