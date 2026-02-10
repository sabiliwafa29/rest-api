import { IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
    @ApiProperty({ example: 'My First Post' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'This is the content of my first post.' })
    @IsString()
    @IsNotEmpty()
    content: string;

    @ApiProperty({ example: true, required: false })
    @IsBoolean()
    @IsOptional()
    isPublished?: boolean;
}
