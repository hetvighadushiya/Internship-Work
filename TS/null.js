var a = null; // valid
var b = undefined; // valid
// Example: function may return null
function findName(id) {
    if (id === 1)
        return "Hetvi";
    return null; // means "not found"
}
var result = findName(2);
if (result === null) {
    console.log("Name not found");
}
else {
    console.log(result);
}
/*
null = intentional empty value
undefined = variable declared but not assigned
TypeScript forces us to check both to avoid runtime errors.
*/
