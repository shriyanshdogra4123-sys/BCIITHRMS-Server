let mongoose = require("mongoose");

let employee_schema = mongoose.Schema({

    employeeID:{
        type: String,
        require: true,
    },
    employeename:{
        type: String,
        require: true,
    },
     employeeemail:{
        type: String,
        require: true,
    },
     phonenumber:{
        type: String,
        require: true,
    },
     dateofbirth:{
        type: String,
        require: true,
    },
    designation:{
        type: String,
        require: true,
    },
    address:{
        type: String,
        require: true,
    },
    joiningdate:{
        type: String,
        require: true,
    },
    department:{
        type: String,
        require: true,
    },
    empImage:{
        type: String,
        require: true,
    },
});

let employee_data = mongoose.model("employee_data", employee_schema);

module.exports = employee_data;