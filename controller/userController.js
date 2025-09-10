const User = require("../model/user")
const client = require('../redisClient')

const createUser = async(req,res)=>{
    try{
        console.log(req.body)
        const userdata = await User.create(req.body)
     
        res.status(200).json({userdata:userdata})

    }catch(error){
        console.log("error occured");
        res.status(500).json({message:error})
    }
}




const getUser = async (req, res) => {
  try {

    const cacheUser = await client.get("users");
    if (cacheUser) {
      console.log("From Redis cache");
      return res.status(200).json(JSON.parse(cacheUser));
    }


    const response = await User.find();
    console.log("📦 From MongoDB");

    await client.set("users", JSON.stringify(response), { EX: 3600 });

    return res.status(200).json(response);
  } catch (error) {
    console.log("Error occurred:", error);
    res.status(500).json({ message: error.message });
  }
};

const updateUser = async(req , res)=>{
    try{
    const {id} = req.params;
    const updatedUser = await User.findByIdAndUpdate(id, req.body,{new:true, runValidators:true})

    if(!updatedUser){
        return res.staus(404).json({message:"user not found"})
    }
    await client.del("users");
    res.status(200).json(updatedUser);
}
catch(error){
    res.status(500).json({message:error.message})
}
}

// Delete User
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Invalidate cache
    await client.del("users");

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createUser, getUser, updateUser, deleteUser };