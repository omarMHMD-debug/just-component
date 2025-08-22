
import { MyService } from './my-service';

describe('MyService', () => { //contaciner for the test cases

  let service = new MyService
  let add = service.add(10, 20);
  let subtract = service.subtract(30, 10);
  let multip = service.multiply(10, 4);

  it('addition operation', () => {

    expect(add).toEqual(30)
  })
  it('subtraction', () => {
    expect(subtract).toEqual(20)
  })
  it('multiply', () => {
    expect(multip).toEqual(40)
  })


});
