import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.css',
  templateUrl: './counter.html',
})
export class Counter {

  counter:WritableSignal<number>=signal<number> (20);

  increaseCounter(){
    this.counter.update((val)=> val+1);
  }

  decreaseCounter(){
    if(this.counter()>0){
    this.counter.update((val)=> val-1);
    }
  }
  resetCounter(){
    this.counter.set(0);
  }

  value:WritableSignal<string> = signal(' ');

  resetvalue(){
    this.value.set("Mukul Jain");
  }
  changevalue(val:string){
    this.value.set(val);
  }

}
