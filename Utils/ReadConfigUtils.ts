// // - import – brings something into your file.
// // - dotenv – package used to read .env files.
// // - * as – imports all exported members under one name.
// // - from 'dotenv' – tells TypeScript which package to import.
//
//
// import *  as dotenv from 'dotenv';
// //load specific env file from vaiable
//
// //| Code | Meaning
// // |---|---|
// // | dotenv.config() | Loads environment variables |
// // | path | Specifies which file to load |
// // | ./env/ | Go inside env folder |
// // | .env. | File name starts with .env. |
// // | ${process.env.ENV} | Gets selected environment |
// // | || 'dev' | If ENV is missing, use dev |
// dotenv.config({path:`./env/.env.${process.env.ENV}`});
//
//
// export class configReader
// {
// static readonly url= configReader.getEnv('URL');
// static  readonly  user=configReader.getEnv('USER');
// static  readonly password=configReader.getEnv('PASSWORD');
// //Syntax	Meaning
// // private	Can only be accessed inside this class
// // static	Can be called using class name
// // getEnv	Method name
// // key: string	Accepts a string parameter
// // : string	Returns a string
//
//     private static getEnv(key:string): string
//     {//node js object process.env
//        const value= process.env[key];
//
//         if(!value)
//
//         {
//             throw Error (`environment ${key} is not available`)
//         }
//
//         //Returns the environment variable value to whoever called the method.
//         return  value;
//
//
//
//
//     }
// }