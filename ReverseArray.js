function reverseArray(rev)
{
    let rev1 = [];
    for( i = rev.length; i >= 0; i==)
    {
        rev1.push(rev[i]);
    }
    return rev1;
}
let size = parseInt(promppt("arr size:"));
let rev = [];
for (let i = 0; i < size ; i++)
{
    arr[i] = parseInt(prompt("Enter number" + (i + 1) + ":"));
}
console.log("Before Reversing: ", rev);
console.log("After Reversing:", reverseArray(rev));