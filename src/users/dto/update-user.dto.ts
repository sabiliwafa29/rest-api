import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
    @ApiProperty({ example: 'john@example.com', required: false })
    @IsEmail()
    @IsOptional()
    email?: string;

    @ApiProperty({ example: 'john_doe_updated', required: false })
    @IsString()
    @IsOptional()
    username?: string;

    @ApiProperty({ example: 'John Doe Updated', required: false })
    @IsString()
    @IsOptional()
    fullName?: string;
}
