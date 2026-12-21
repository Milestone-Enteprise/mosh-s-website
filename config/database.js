import { connect } from '@tidbcloud/serverless';


import dotenv from "dotenv"
dotenv.config();

export const database = connect({
    url: process.env.DATABASE_URL,
}
     
)

