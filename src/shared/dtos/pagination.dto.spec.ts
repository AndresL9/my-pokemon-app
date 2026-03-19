import { validate } from "class-validator";
import { PaginationDto } from "./pagination.dto"
import 'reflect-metadata';

describe('PaginatioDto', ()=>{
    it('shoulf¿d validate with defaul values',async()=>{
        const dto = new PaginationDto();

        const errrors = await validate(dto);

        console.log(errrors);
    })
})