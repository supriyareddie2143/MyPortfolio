function WMA(id,name)
{
    this.id=id;
    this.name=name;
}
function  Batch1(id,name)
{
    WMA.call( this,id,name);
    // console.log(Batch1(22,"rani"));
    // console.log(Batch1(name));
}
 document.writeln(new Batch1(101,"shiva").name);
// var student =new Batch1(2023,"shiva");
// var student =new Batch1(2025,"shivani");
//  Batch1(2026,"vani");




