import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
    constructor(
        @InjectRepository(Post)
        private postsRepository: Repository<Post>,
    ) { }

    async create(createPostDto: CreatePostDto, userId: number): Promise<Post> {
        const post = this.postsRepository.create({
            ...createPostDto,
            userId,
        });

        return this.postsRepository.save(post);
    }

    async findAll(): Promise<Post[]> {
        return this.postsRepository.find({
            relations: ['user'],
            select: {
                user: {
                    id: true,
                    username: true,
                    email: true,
                },
            },
        });
    }

    async findByUser(userId: number): Promise<Post[]> {
        return this.postsRepository.find({
            where: { userId },
            relations: ['user'],
            select: {
                user: {
                    id: true,
                    username: true,
                    email: true,
                },
            },
        });
    }

    async findOne(id: number): Promise<Post> {
        const post = await this.postsRepository.findOne({
            where: { id },
            relations: ['user'],
            select: {
                user: {
                    id: true,
                    username: true,
                    email: true,
                },
            },
        });

        if (!post) {
            throw new NotFoundException(`Post with ID ${id} not found`);
        }

        return post;
    }

    async update(
        id: number,
        updatePostDto: UpdatePostDto,
        userId: number,
    ): Promise<Post> {
        const post = await this.findOne(id);

        // Check if user owns the post
        if (post.userId !== userId) {
            throw new ForbiddenException('You can only update your own posts');
        }

        Object.assign(post, updatePostDto);
        return this.postsRepository.save(post);
    }

    async remove(id: number, userId: number): Promise<void> {
        const post = await this.findOne(id);

        // Check if user owns the post
        if (post.userId !== userId) {
            throw new ForbiddenException('You can only delete your own posts');
        }

        await this.postsRepository.remove(post);
    }
}
