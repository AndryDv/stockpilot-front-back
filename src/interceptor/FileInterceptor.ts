import { extname } from "path"
import { Request } from "express";

export const EditFileName = (
    req: Request,
    file: any,
    callback: (error: Error | null, filename: string) => void,
) => {
    try{
        let imageName = `${(Math.random() * 10000000).toFixed()}${(Math.random() * 10000000).toFixed()}`
        const extension = extname(file.originalname)
        imageName += extension
        callback(null, imageName)
        //1213654687654.jpg
    }
    catch(error){
        callback(error, "")
    }
}