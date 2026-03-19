import { error } from 'console';
import {sum} from './sum';

describe('sum.helper.ts',()=>{
    
    it('should sum two numbers',()=>{
    //arrange
    const num1 = 10;
    const num2 = 20;
    //act
    const result = sum(num1,num2);
    //assert
    expect(result).toBe(num1+num2);
    if (result !== num1+num2){
        throw new Error('Se esperaba que fuera 30');
    } 
})

})