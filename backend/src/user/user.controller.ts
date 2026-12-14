import { Body, Controller, Post } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User } from './user.schema';

@Controller('api/user')
export class UserController {
  constructor(
    @InjectModel(User.name) private users: Model<User>,
    private jwt: JwtService,
  ) {}

  @Post('register')
  async register(@Body() b: { name: string; email: string; password: string }) {
    if (!b?.name || !b?.email || !b?.password)
      return { success: false, message: 'All fields are required' };
    if (b.password.length < 8)
      return { success: false, message: 'Password must be at least 8 characters' };
    const email = b.email.trim().toLowerCase();
    if (!email)
      return { success: false, message: 'A valid email is required' };
    if (await this.users.findOne({ email }))
      return { success: false, message: 'User already exists' };

    const user = await this.users.create({
      name: b.name,
      email,
      password: await bcrypt.hash(b.password, 10),
    });
    return { success: true, token: this.jwt.sign({ id: user._id }) };
  }

  @Post('login')
  async login(@Body() b: { email: string; password: string }) {
    if (!b?.email || !b?.password)
      return { success: false, message: 'Email and password are required' };
    const user = await this.users.findOne({
      email: b.email.trim().toLowerCase(),
    });
    if (!user || !(await bcrypt.compare(b.password, user.password)))
      return { success: false, message: 'Invalid email or password' };
    return { success: true, token: this.jwt.sign({ id: user._id }) };
  }
}
