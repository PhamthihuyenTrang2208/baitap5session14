let manageProgram =[{
    name: "huyenTrang",
    age: 21,
    id: 5432123456
},
{
    name: "thuyChi",
    age: 20,
    id: 4324566589
},
{
    name: "ngocNhi",
    age:19,
    id: 8904567548
}];
let userInput = prompt(`Nhập vào số tương ứng với chức năng bạn muốn thực hiện tại đây:
    1.Thêm sinh viên mới.
    2. Hiển thị danh sách sinh viên.
    3. Xóa sinh viên theo ID.`);
switch(userInput){
case"1": {
    let name = prompt(`Hãy nhập vào tên sinh viên`);
    let age = Number(prompt(`Hãy nhập vào tuổi của sinh viên ${name};`));
    let id = Number(prompt(`Hãy nhập vào mã sinh viên ${name}`));
    let contact={
        name:name,
        age: age,
        id:id
    };
    manageProgram.push(contact);
    for(let index in manageProgram){
    console.log("name:"+manageProgram[index].name);
    console.log("age:"+manageProgram[index].age);}
}
break;
case"2":{
    for(let index in manageProgram){
   console.log("name:"+manageProgram[index].name);
    console.log("age:"+manageProgram[index].age);
}

}
break;
case"3":{
    let userInputId = Number(prompt("Hãy nhập vào mã sinh viên cần xóa:"));
    for( let value of manageProgram){
            let index = manageProgram.findIndex(student=>student.id===userInputId);
            if(index!==-1){
            manageProgram.splice(index,1);
            alert("Đã xóa sinh viên khỏi danh sách.");
            console.log(`Danh sách sau khi xóa`);
            display(manageProgram);
            break;
        }
        else {
            alert("mã sinh viên đã nhập không tồn tại");
    }}
break;
}
default:
    alert("Lựa chọn khoong hợp lệ.");
}
function display(manageProgram){
     for(let index in manageProgram){
    console.log("name:"+manageProgram[index].name);
    console.log("age:"+manageProgram[index].age);}
}
