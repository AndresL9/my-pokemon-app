import { Type } from "class-transformer";
import {IsArray, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min, MinLength} from "class-validator";

export class CreatePokemonDto {

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    type: string;

    @IsNumber()
    @IsOptional()
    @Min(1)
    hp?: number;

    @IsOptional()
    @IsArray()
    @IsString({each: true})
    sprites?: string[];
}
