import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument } from './menu.schema';

@Injectable()
export class MenuService implements OnModuleInit {
    constructor(@InjectModel(Menu.name) private menuModel: Model<MenuDocument>) { }

    async onModuleInit() {
        const count = await this.menuModel.countDocuments().exec();
        if (count === 0) {
            console.log('No menu items found. Bootstrapping initial Indian menu...');
            const initialItems = [
                {
                    name: "Butter Chicken (Murgh Makhani)",
                    description: "Tender chicken pieces cooked in a rich, creamy tomato and butter sauce.",
                    price: 450,
                    category: "Main Course",
                    imageUrl: "https://images.unsplash.com/photo-1603894584202-93306d84c161?auto=format&fit=crop&q=80&w=800"
                },
                {
                    name: "Paneer Tikka",
                    description: "Marinated cottage cheese cubes grilled with bell peppers and onions.",
                    price: 320,
                    category: "Appetizers",
                    imageUrl: "https://images.unsplash.com/photo-1567184109411-b28f21ee09ac?auto=format&fit=crop&q=80&w=800"
                },
                {
                    name: "Garlic Naan",
                    description: "Soft leavened bread flavored with garlic and cilantro.",
                    price: 80,
                    category: "Breads",
                    imageUrl: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800"
                },
                {
                    name: "Chicken Biryani",
                    description: "Fragrant basmati rice cooked with spiced chicken and aromatic herbs.",
                    price: 380,
                    category: "Main Course",
                    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800"
                },
                {
                    name: "Gulab Jamun",
                    description: "Deep-fried milk dumplings soaked in rose-flavored sugar syrup.",
                    price: 150,
                    category: "Desserts",
                    imageUrl: "https://images.unsplash.com/photo-1589119908199-440409403d19?auto=format&fit=crop&q=80&w=800"
                },
                {
                    name: "Mango Lassi",
                    description: "Refreshing yogurt-based drink blended with sweet mango pulp.",
                    price: 120,
                    category: "Beverages",
                    imageUrl: "https://images.unsplash.com/photo-1549421263-600494df3071?auto=format&fit=crop&q=80&w=800"
                }
            ];
            await this.menuModel.insertMany(initialItems);
        }
    }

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
