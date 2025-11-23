batch1="Degree";
wmab1();
function wmab1(){
    console.log("global variable is batch1",batch1);
}
{
    batch2="B.tech";
    console.log("local variable is batch1",batch1);
    
}