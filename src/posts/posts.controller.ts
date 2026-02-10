import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    Request,
    ParseIntPipe,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
} from '@nestjs/swagger';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Posts')
@Controller('posts')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PostsController {
    constructor(private readonly postsService: PostsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new post' })
    @ApiResponse({ status: 201, description: 'Post successfully created' })
    create(@Body() createPostDto: CreatePostDto, @Request() req) {
        return this.postsService.create(createPostDto, req.user.id);
    }

    @Get()
    @ApiOperation({ summary: 'Get all posts' })
    @ApiResponse({ status: 200, description: 'Return all posts' })
    findAll() {
        return this.postsService.findAll();
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get all posts by user' })
    @ApiResponse({ status: 200, description: 'Return all posts by user' })
    findByUser(@Param('userId', ParseIntPipe) userId: number) {
        return this.postsService.findByUser(userId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get post by ID' })
    @ApiResponse({ status: 200, description: 'Return post by ID' })
    @ApiResponse({ status: 404, description: 'Post not found' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.postsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update post' })
    @ApiResponse({ status: 200, description: 'Post successfully updated' })
    @ApiResponse({ status: 404, description: 'Post not found' })
    @ApiResponse({ status: 403, description: 'Forbidden - not the post owner' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updatePostDto: UpdatePostDto,
        @Request() req,
    ) {
        return this.postsService.update(id, updatePostDto, req.user.id);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete post' })
    @ApiResponse({ status: 200, description: 'Post successfully deleted' })
    @ApiResponse({ status: 404, description: 'Post not found' })
    @ApiResponse({ status: 403, description: 'Forbidden - not the post owner' })
    remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
        return this.postsService.remove(id, req.user.id);
    }
}
