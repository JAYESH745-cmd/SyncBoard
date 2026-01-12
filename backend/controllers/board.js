

const generateRoom=(req,res)=>{
    const length=9;
    try {
        const Room_id= Math.random().toString(36).substring(2,length+2);
        return res.status(200).json({status:true,Room_id});
    } catch (error) {
        console.log(error);
        return res.status(400).json({status:false,error});
    }
}

module.exports={generateRoom};