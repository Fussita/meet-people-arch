import { IService, IEncryptor, Result, IUUIDGenerator } from '_libs/core'
import { IAccountRepository } from 'src/account/application/repository-interface/account-repository.interface'
import { EmailRegisteredException } from '../../exception'
import { SignUpEntry } from './dto/sign-up-entry-dto'
import { SignUpResponse } from './dto/sign-up-response-dto'

export class SignUpService implements IService<SignUpEntry, SignUpResponse> {

    constructor(
        private readonly accountRepo: IAccountRepository,
        private readonly encryptor: IEncryptor,
        private readonly idGen: IUUIDGenerator,
    ) {}

    async execute(data: SignUpEntry): Promise<Result<SignUpResponse>> {
        const exists = await this.accountRepo.findByEmail(data.email)
        if (exists.isSuccess()) return Result.fail( EmailRegisteredException.create() )
        const cipherPassword = await this.encryptor.hash(data.password)
        const result = await this.accountRepo.saveAccount({
            id: this.idGen.generate(),
            email: data.email,
            password: cipherPassword,
        })
        if (!result.isSuccess()) return Result.fail(result.Error)
        return Result.success({
            userId: result.Value.id
        })
    }

}