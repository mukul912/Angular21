import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  touchMe(){
    alert("hey why are you touching me ?")
  }

  count = 0;
  Counter(action:string){
    if(action == 'minus' ){
      this.count>0  && this.count-- 
    }
    else {
      this.count++;

    }
  }

  handleEvent(eventName : string){
    console.log(eventName)
  }

  data="Mukul Jain" // auto detect
  data2:string = "Jain Mukul"

  data3 : string | number = 20  // mutiple type of data in a single variable 
  data4 : any = 20 // any type of data in a single variable
  updateData(){
    this.data3="Mukul jain"
  }
  editData(val:string){
    this.data3=val;

    console.log(this.sum(3,98))
  }

  sum(a:number, b:number):number {
    return a+b;
  }

  handleEve(event: Event ){
    console.log(event)  // pointerEvent
  }
  handleEve2(event: PointerEvent ){
    console.log(event)  //
  }

  handleEve3(event: PointerEvent | Event ){
    console.log(event)  //
  }
}
