import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { ACGuard, UseRoles } from 'nest-access-control';
import { ApiOperation, ApiTags, ApiParam, ApiBody } from '@nestjs/swagger';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { User } from './entities/user.entity';

@ApiTags('users') // Tag for grouping in Swagger
@Controller('user')
export class UserController {
  constructor(private readonly usersService: UserService) {}

  @Get()
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'read',
    resource: 'users',
  })
  @ApiOperation({ summary: 'Fetch All Users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'read',
    resource: 'users',
  })
  @ApiOperation({ summary: 'Fetch 1 User with User Id' })
  @ApiParam({ name: 'id', description: 'The user ID', example: 1 })
  findOne(@Param('id') id: number) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'update',
    resource: 'users',
  })
  @ApiOperation({ summary: 'Update the existing User' })
  @ApiParam({ name: 'id', description: 'The user ID', example: 1 })
  @ApiBody({ type: UpdateUserDto })
  update(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Delete the existing User' })
  @ApiParam({ name: 'id', description: 'The user ID', example: 1 })
  remove(@Param('id') id: number, @CurrentUser() user: User) {
    const targetUserId = Number(id);
    const requesterUserId = Number(user.id);
    const isAdmin = String(user.roles).toLowerCase() === 'admin';

    if (!isAdmin && targetUserId !== requesterUserId) {
      throw new ForbiddenException(
        'You can only delete your own account unless you are an admin',
      );
    }

    return this.usersService.remove(targetUserId);
  }
}
