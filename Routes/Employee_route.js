
let express = require("express");
let employee_router = require("./Route")

let {PostEmployeeAPI, GetEmployeeAPI, UpdateEmployeeAPI, UpdatebyIDEmployeeAPI, DeleteEmployeeAPI} = require("../Controller/Employee_controller");
let EmployeeProfile = require("../Files/EmployeeImage");


employee_router.post("/api/post/employees", PostEmployeeAPI);
employee_router.get("/api/get/employees", GetEmployeeAPI);
employee_router.put("/api/update/byemail",  EmployeeProfile, UpdateEmployeeAPI);
employee_router.put("/api/update/byid/:id", UpdatebyIDEmployeeAPI);
employee_router.delete("/api/delete/:id", DeleteEmployeeAPI);


module.exports = employee_router;
