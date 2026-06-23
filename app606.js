//1.สร้งฟังก์ชั่น Callback เตรียมไว้
function sayGoodbye() {
    console.log(`Bye bye!:See you again`);   
}

//2.สร้างฟังก์ชั่นที่รับ Callback เข้ามาทำงานด้านใน
function greetUser(name, callbackFunction) {
    console.log(`Hello ${name}!`);
    //เรียกใช้งานฟังก์ชั่รนที่ส่งเข้ามา
    callbackFunction();
}
//3.เรียกใช้งานฟังก์ชั่นหลัก โดยส่งฟังก์ชั่น sayGoodbye เข้าไปเป็นพารามิเตอร์
greetUser("Somchai", sayGoodbye);
