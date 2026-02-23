import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { MenuService } from './menu.service';

@Controller('menu')
export class MenuController {
    constructor(private readonly menuService: MenuService) { }

    @Post()
    create(@Body() createMenuDto: any) {
        return this.menuService.create(createMenuDto);
    }

    @Get()
    findAll() {
        return this.menuService.findAll();
    }

    @Get('search')
    search(@Query('q') query: string) {
        return this.menuService.search(query);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.menuService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateMenuDto: any) {
        return this.menuService.update(id, updateMenuDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.menuService.remove(id);
    }
}
