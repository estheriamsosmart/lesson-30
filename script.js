function validateform()
{
    var x= document.forms["myform"]["fname"].value;
    if(x=="") {
        alert("name must be filled out");
        return false;
    }
    else document.write ("name submitted")
}
function myFunction() {
    var inpObj = document.getElementById("id1");
    if (!inpObj.checkValidity()) {
        document.getElementById("result").innerHTML = inpObj.validationMessage;
    }
    else {
        document.getElementById("result").innerHTML = "Input OK";
    }
} 