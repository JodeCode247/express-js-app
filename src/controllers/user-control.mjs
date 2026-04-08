
export class UserController{
    constructor(userService){
        this.userService = userService
    }
    
    async register(req,res){
    try {
        const {email,username,password} = req.body
        const user = await this.userService.create(email,password,username)

        return res.status(201).json({
                message: "User registered successfully",
                user: { id: user._id, email: user.email, username: user.username }
            });
    }catch (error) {
            return res.status(400).json({ error: error.message });
        }

    }

    async login(req,res){
        try{
            const {email,password} = req.body;
            
            const response = await this.userService.authenticate(email,password);

            return res.status(200).json({
                message:response.message
            })

        }catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }





}