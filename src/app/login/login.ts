import { Component, computed, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  // computersignals
  height =20;
  width = 100;
  area = this.height* this.width;

  updateheight(){
    this.height++;
    this.area = this.height* this.width;

  }
  
  heightcomputed =signal(20);
  widthcomputed = signal(100);
  areacomputed = computed(()=>this.heightcomputed()* this.widthcomputed());
  

  updateheightcomputed(){
    this.heightcomputed.set(this.heightcomputed()+10);
    //this.areacomputed = this.heightcomputed* this.widthcomputed;

  }
  
  
  
  
  
  data=20;

  count=signal(5);

  constructor(){
    effect(()=>{
      console.log("this is data",this.data);
      console.log("this is count ",this.count());

      if(this.count()==10){
        this.count.set(0);
      }
    })
  }

  updateData(){
    this.data++;
  }

  updateCount(){
    this.count.set(this.count()+1);
  }






  btndisable=true;
  inputReadonly=false;
  toggle(){
    this.btndisable = !this.btndisable;
  }
}
