const Users = require ('../model/usermodel')

const createUser = async(req,res) =>{
    try {
        const {name ,age,phone,category } = req.body

        const result = await Users.create(
            {name ,age, phone,category}
        )
        if(!result){
            res.status(400).json({message:"Data not created"})
        }
        res.status(200).json({message:"Data created Successfully"})

    } catch (error) {
        res.status(500).json({message:"Something went wrong creating data"})
        
    }

}

const getUser = async (req, res) => {
    try {
        const result = await Users.find()
        if (!result) {
            res.status(400).json({ message: "no data found" })
        }
        res.status(200).json({ message: "Data Found Successfully", result })
    } catch (error) {
        res.status(500).json({ message: "Something went wrong while getting the data" })
    }
}
module.exports  = {createUser,getUser}