import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService implements OnModuleInit {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async onModuleInit() {
        const userCount = await this.userModel.countDocuments().exec();
        if (userCount === 0) {
            console.log('No users found. Creating default admin...');
            await this.create({
                name: 'Administrator',
                email: 'admin@bhojan.com',
                password: 'adminpassword',
                role: 'admin',
            });
        }
    }

    async create(userDto: any): Promise<User> {
        const hashedPassword = await bcrypt.hash(userDto.password, 10);
        const newUser = new this.userModel({
            ...userDto,
            password: hashedPassword,
        });
        return newUser.save();
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.userModel.findOne({ email }).exec();
    }
}
