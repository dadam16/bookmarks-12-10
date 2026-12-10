import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {

  constructor(private readonly db:PrismaService){}


  addBmToFolder(bmid: number, folderId: number) {
    return this.db.bookmark.update({
      data:{folderId},
      where:{id:bmid}
    })
   /*return this.db.folder.update({
    data:{
      bookmarks:{
        connect:{
          id:bmid
        }
      }
    },
    where:{id:folderId}
   })*/
  }
  getHello(): string {
    return 'Hello World!';
  }
}
