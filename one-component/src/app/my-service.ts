import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MyService {

  add(x: number, y: number) {
    return x + y
  }

  subtract(x: number, y: number) {
    return x - y;
  }
  multiply(x: number, y: number) {
    return x * y;
  }

}
