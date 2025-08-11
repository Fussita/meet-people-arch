import { AuthData } from "../../../common/application/model/auth-data.interface"

export class DataUserSingleton {
    private static data: DataUserSingleton
    private state: AuthData = {
        id: '',
        token: '',
    }

    private constructor(){}

    static getInstance(): DataUserSingleton {
        if (!DataUserSingleton.data) 
            this.data = new DataUserSingleton()
        return this.data
    }

    deleteData() {
        this.state = {
            id: '',
            token: ''
        }
    }

    setData( state: AuthData ) {
        this.state = state
    }

    get Data() { return this.state }

}