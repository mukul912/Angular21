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

}
