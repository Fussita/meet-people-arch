import { Pagination, Result } from "_libs/core"
import { UserModel } from "../entity-model/user-model"

export interface IUserRepository {
  saveUser(entry: UserModel): Promise<Result<UserModel>>
  findById(id: string): Promise<Result<UserModel>>
  updateUser(entry: UserModel): Promise<Result<string>>
  findMany(user: UserModel, pag: Pagination): Promise<Result<UserModel[]>>
  findManyMatches(user: UserModel, pag: Pagination): Promise<Result<UserModel[]>>
}

