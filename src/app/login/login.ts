import { Component, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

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
