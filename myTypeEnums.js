var rgb1 = [255, 0, 255];
var newUser = [1, "Hitesh", true];
newUser[1] = "hc.com";
newUser.push(true);
// console.log(newUser) ;
var Role;
(function (Role) {
    Role[Role["SuperAdmin"] = 0] = "SuperAdmin";
    Role[Role["Admin"] = 1] = "Admin";
    Role[Role["HR"] = 2] = "HR"; // 2
})(Role || (Role = {}));
var userRole = Role.Admin;
console.log(userRole); // 1
console.log(Role.SuperAdmin); // 0
console.log(Role.HR); // 2
