import { Controller, Get, Post, Delete, Body, Param, Query } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtPayload } from '../auth/jwt.strategy';
import { CreateChannelDto, AddMembersDto, RemoveMemberDto } from './dto';

@Controller('api/chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('channels')
  getChannels(@CurrentUser() user: JwtPayload) {
    return this.chatService.getChannels(user.sub);
  }

  @Post('channels')
  createChannel(
    @Body() dto: CreateChannelDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.chatService.createChannel(dto, user);
  }

  @Get('channels/:id/messages')
  getMessages(
    @Param('id') channelId: string,
    @CurrentUser() user: JwtPayload,
    @Query('limit') limit?: string,
    @Query('before') before?: string,
  ) {
    return this.chatService.getMessages(
      channelId,
      user.sub,
      limit ? parseInt(limit, 10) : 50,
      before,
    );
  }

  @Get('channels/:id/members')
  getMembers(@Param('id') channelId: string, @CurrentUser() user: JwtPayload) {
    return this.chatService.getMembers(channelId, user.sub);
  }

  @Post('channels/:id/members')
  addMembers(
    @Param('id') channelId: string,
    @Body() dto: AddMembersDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.chatService.addMembers(channelId, user.sub, dto.member_ids);
  }

  @Delete('channels/:id/members')
  removeMember(
    @Param('id') channelId: string,
    @Body() dto: RemoveMemberDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.chatService.removeMember(channelId, user.sub, dto.user_id);
  }
}
