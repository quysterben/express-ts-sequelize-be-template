import { StatusCodes } from 'http-status-codes';
import { AppError } from '../middlewares/errorHandler';
import models from '../models';

const { EndUser } = models;

class UserService {
  public async getEndUserById(id: number) {
    const endUser = await EndUser.findByPk(id);
    if (!endUser) throw new AppError(StatusCodes.NOT_FOUND, 'End user not found');

    return endUser;
  }

  public async getEndUsers() {
    return await EndUser.findAll();
  }
}

export default UserService;
