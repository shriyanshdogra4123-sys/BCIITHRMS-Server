let employee_data = require("../Model/employee_schema");

let PostEmployeeAPI = async (req, res) => {
  let {
    employeeID,
    employeename,
    employeeemail,
    phonenumber,
    dateofbirth,
    address,
    designation,
    joiningdate,
    department,
  } = req.body;

  try {

    let existing_employee = await employee_data.findOne({employeeemail: employeeemail});
      if(existing_employee){
        return res
        .status(409)
        .json({success:false,message:"User already exist"});
      }

    if (
      !employeeID ||
      !employeename ||
      !employeeemail ||
      !phonenumber ||
      !address ||
      !dateofbirth ||
      !designation ||
      !joiningdate ||
      !department
    ) {
      return res
        .status(401)
        .json({ success: false, message: "Field is required" });
    }
    

    let data = await employee_data({
      employeeID: employeeID,
      employeename: employeename,
      employeeemail: employeeemail,
      phonenumber: phonenumber,
      address: address,
      dateofbirth: dateofbirth,
      designation: designation,
      joiningdate: joiningdate,
      department: department,
    }).save();

    return res.status(201).json({ success: true, message: "Record created" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
}
};

  let GetEmployeeAPI = async (req,res) =>{

    try {

        let data = await employee_data.find();
        return res.status(200).json({success:true, message:"Record found successfully", data:data});
        
    } catch (error) {
        return res.status(500).json({success:false, message:"Something went wrong!"});
    }
  }


  let UpdateEmployeeAPI = async(req,res) => {
   
    console.log(req.files.empImage[0].filename);

    let empImage = req.files.empImage[0].filename;


    let {
    employeeID,
    employeename,
    employeeemail,
    phonenumber,
    dateofbirth,
    address,
    designation,
    joiningdate,
    department,
  } = req.body;

    try {

      let existing_employee = await employee_data.findOne({employeeemail:employeeemail});

      if(!existing_employee){
        return res.status(404).json({success:false, message:"Record not found"})

      }

      if(req.files){

        let update_employee_image = await employee_data.updateOne({employeeemail:employeeemail},
          {$set:{
            empImage:empImage,
          },
        })

        return res.status(200).json({success:true, message: "Profile Image Updated Successfully"})
      }

      let update_employee = await employee_data.updateOne({employeeemail:employeeemail},
        {$set:{
          employeeID:employeeID,
          employeename:employeename,
          employeeemail:employeeemail,
          phonenumber:phonenumber,
          dateofbirth:dateofbirth,
          address:address,
          designation:designation,
          joiningdate:joiningdate,
          department:department,
      },
    },
  );
  return res.status(200).json({success:true, message:"Update Successfully"})


      
    } catch (error) {

    return res.status(500).json({success:false, message:"Something went wrong"})
      
    }
  }

let UpdatebyIDEmployeeAPI = async(req,res) => {

  console.log(req.body);
  console.log(req.params);
 

  let {id} = req.params;

  let {
    employeeID,
    employeename,
    employeeemail,
    phonenumber,
    dateofbirth,
    address,
    designation,
    joiningdate,
    department,
  } = req.body;


  try {

    let update_employee = await employee_data.findByIdAndUpdate(id,{

          employeeID:employeeID,
          employeename:employeename,
          employeeemail:employeeemail,
          phonenumber:phonenumber,
          dateofbirth:dateofbirth,
          address:address,
          designation:designation,
          joiningdate:joiningdate,
          department:department,
    },
  );

  if(!update_employee){
    return 
    res
    .status(404)
    .json({success:false, message:"Record not found"});

  }

  
  return res.status(200).json({success:true, message:"Record updated successfully"})
  
  } catch (error) {
    return res.status(500).json({success:false, message:"Something went wrong"})
  }

};

let DeleteEmployeeAPI = async (req, res) => {
  let { id } = req.params;

  try {
    let delete_employee = await employee_data.findByIdAndDelete(id);

    if (!delete_employee) {
      return res
        .status(404)
        .json({
          success: false,
          message: "Record not found",
        });
    }

    return res
      .status(200)
      .json({
        success: true,
        message: "Record deleted successfully",
      });

  } catch (error) {
    return res
      .status(500)
      .json({
        success: false,
        message: "Something went wrong",
      });
  }
};


module.exports = {PostEmployeeAPI, GetEmployeeAPI, UpdateEmployeeAPI, UpdatebyIDEmployeeAPI, DeleteEmployeeAPI};

