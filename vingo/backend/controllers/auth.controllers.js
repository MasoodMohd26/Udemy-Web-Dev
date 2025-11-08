export const signup=async (req, res) => {
    try {
        const {fullName,email,password,mobile,role}=req.body
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({message:"User already exists"})
        }
        if (password.length<6){
            return res.status(400).json({message:"Password must be at least 6 characters"})
        }
        if (mobile.length<10){
            return res.status(400).json({message:"Mobile number must be at least 10 characters"})
        }
        const hashedPassword=await bcrypt.hash(password,10)
        user=await User.create({
            fullName,
            email,
            password:hashedPassword,
            mobile,
            role
        })

        const token = await gentoken(user._id)
        res.cookie("token", token, {
            secure: false,
            sameSite:"strict",
            maxAge : 7*24*60*60*1000,
            httpOnly:true
        })
        res.status(201).json({user})


    } catch (error) {
        return res.status(500).json(`sign up error ${error}`)
        console.log(error)
    }
}
export const signin=async (req, res) => {
    try {
        const {email,password}=req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User does not exist"})
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({message:"Invalid password"})
        }
        const token = await gentoken(user._id)
        res.cookie("token", token, {
            secure: false,
            sameSite:"strict",
            maxAge : 7*24*60*60*1000,
            httpOnly:true
        })
        res.status(201).json({user})
    } catch (error) {
        return res.status(500).json(`sign in error ${error}`)
        console.log(error)
    }
}
export const signout =async (req, res) => {
    try {
        res.clearCookie("token")
        res.status(200).json({message:"User signed out"})
    } catch (error) {
        return res.status(500).json(`sign out error ${error}`)
        
    }
}