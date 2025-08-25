// Accesssing
const firstName=document.getElementById('firstName');
const lastName=document.getElementById('lastName');
const form=document.getElementById('nameForm');
const para=document.getElementById('formattedName');
form.addEventListener('submit',function (event) {
    event.preventDefault();
    let trimmedValue=firstName.value.trim();
    console.log(trimmedValue);
    let firstValue=trimmedValue.charAt(0);
    let upperFirstName=firstValue.toUpperCase();
    console.log(upperFirstName);
    // access the remianing part of string 
    let remianingString=trimmedValue.slice(1);
    console.log(remianingString);
    para.textContent=upperFirstName.concat(remianingString)
    // jis trah humne first name ko format kiya ha same use trah last name ko bhi kijiye
    
})