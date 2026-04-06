
export const loggerMiddleWare = (req,res,next) => {
    console.log(`${new Date()}---${req.method} ---${req.url}`)
    console.log('this is a logger middleware')
    next();
}




