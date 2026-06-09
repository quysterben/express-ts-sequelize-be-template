import { Request, Response, NextFunction, CookieOptions } from 'express';
import { StatusCodes } from 'http-status-codes';

import UserService from '../services/user.service';

class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  public getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await this.userService.getEndUsers();
      res.status(StatusCodes.OK).json(users);
    } catch (error) {
      next(error);
    }
  }

  public getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as unknown as { id: number };
      const user = await this.userService.getEndUserById(id);
      res.status(StatusCodes.OK).json(user);
    } catch (error) {
      next(error);
    }
  }
}

export default UserController;
