import { Type } from "class-transformer";
import {IsArray, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Min, MinLength} from "class-validator";

export class PaginationDto{

    @IsOptional()
    @IsNumber()
    @Min(1)
    @Type(()=>Number)
    page?: number;

    @IsOptional()
    @IsNumber()
    @Min(1)
    @Type(()=>Number)
    limit?: number;


}