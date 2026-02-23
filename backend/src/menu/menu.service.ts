import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument } from './menu.schema';

@Injectable()
export class MenuService {
    constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) { }

    async create(createMenuDto: any): Promise<Menu> {
        const createdMenu = new this.menuModel(createMenuDto);
        return createdMenu.save();
    }

    async findAll(): Promise<Menu[]> {
        return this.menuModel.find().exec();
    }

    async findOne(id: string): Promise<Menu> {
        return this.menuModel.findById(id).exec();
    }

    async update(id: string, updateMenuDto: any): Promise<Menu> {
        return this.menuModel.findByIdAndUpdate(id, updateMenuDto, { new: true }).exec();
    }

    async remove(id: string): Promise<any> {
        return this.menuModel.findByIdAndDelete(id).exec();
    }

    async search(query: string): Promise<Menu[]> {
        return this.menuModel.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { category: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } }
            ]
        }).exec();
    }
}
