import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  //data type of signal 
  //data:WritableSignal<string|number> = signal<number | string >("Anil");
  users:WritableSignal<string[]> = signal(["Mukul","Jain","J"]);
  speed2:Signal<number>=computed<number>(()=>90);
  handleData2(){
    //this.data.set(20);
    this.users.update((item)=>[...item,'Microsoft']);
    console.log(this.users());
  }


  
  
  
  
  
  
  
  //effects in angular
  
  speed = signal(10);
  color = "black";
  constructor(){
    effect(()=>{
      console.log("speed:",this.speed());
      if(this.speed()>=10 && this.speed()<80){
        this.color="green";
      }
      if(this.speed()>=80 && this.speed()<120){
        this.color="orange";
      }
      if(this.speed()>=120 ){
        this.color="red";
        alert("please lower your speed")
      }

    })
  }
  increaseSpeed(){
    this.speed.set(this.speed()+10);
  }  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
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

  // constructor(){
  //   effect(()=>{
  //     console.log("this is data",this.data);
  //     console.log("this is count ",this.count());

  //     if(this.count()==10){
  //       this.count.set(0);
  //     }
  //   })
  // }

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
