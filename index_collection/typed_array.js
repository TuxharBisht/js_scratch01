//yaha specific data type ka array banaya hai
// Int8Array	8-bit signed integer  jaise value 128 se 127 k beech honi cahiye
// Uint8Array	8-bit unsigned integer or ye positive hi rahega 0 se 255 k beech
// Int16Array	16-bit signed integer  
// Uint16Array	16-bit unsigned integer
// Int32Array	32-bit signed integer
// Float32Array	32-bit floating-point same but floating
// Float64Array	64-bit floating-point

//pehle assign kia fir value define kia
let numbers = new Int8Array(5);
numbers[0]=10;
numbers[1]=20;
numbers[2]=30;
numbers[3]=40;
numbers[4]=50;

//or
//yaha pehle size define hoga
let numbers2 = new Int8Array([10,20,30,40,50]);
console.log([...numbers2]);
numbers2[0]=11;
///... is used here to spread the array elements into a new array for logging
console.log([...numbers2]);
