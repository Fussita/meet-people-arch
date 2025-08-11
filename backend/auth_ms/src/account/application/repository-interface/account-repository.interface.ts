import { Result } from "_libs/core"
import { AccountModel } from "../entity-model/account-model.interface"

export interface IAccountRepository {
  saveAccount(entry: AccountModel): Promise<Result<AccountModel>>
  findById(id: string): Promise<Result<AccountModel>>
  findByEmail(email: string): Promise<Result<AccountModel>>
}

