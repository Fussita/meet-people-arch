import { Provider } from "@nestjs/common";
import { connect } from "mongoose";
import { envs } from "src/config/envs";

export const MongooseDataBaseProvider: Provider = 
  {
    provide: 'NoSQL',
    useFactory: async () => {
      try {
        const connection = await connect( `mongodb://${envs.db_user}:${envs.db_password}@${envs.db_host}:27017/`, {dbName: envs.db_name });
        //const connection = await connect( 'mongodb://admin:password@localhost:27017/', {dbName: 'mongodb'})
        //const connection = await connect( `mongodb://localhost:27017/`, { dbName: 'tinder_db' });
        return connection;
      } catch (error) {
        console.log(`Error al conectar a MongoDB: ${error.message}`);
        throw error;
      }
    },
  }

    // static MONGO_URL: string = 'mongodb://admin:password@localhost:27017/'
    // static MONGO_URL: string = 'mongodb://localhost:27017/