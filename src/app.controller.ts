import { Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App',
    };
  }

  @Post('/bookmarks/:bmid/addto/:folderid')
  addBmToFolder(
    @Param('bmid') bmid: string,
    @Param('folderid') folderid: string,
  ) {
    return this.appService.addBmToFolder(Number(bmid), Number(folderid));
  }
}
