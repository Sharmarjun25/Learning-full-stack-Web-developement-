// given an array , give me back a new array in which every element must be multiplied by 2 

const array = [ 1 ,2 , 3 , 4];
const newArray = [];
for(let i = 0 ; i < array.length ; i++){
    newArray.push(array[i]*2);
}
console.log(newArray);

// how can we do this using maps

/*function transform(){
    return i *2;
}
 const ans = array.map(transform);
 console.log(ans);*/

 //filtering
 //given an input array filter this using filter

 const arr = [ 1 , 2 , 3 , 4];
 function filterlogic(n){
    if(n%2==0){
        return true;
    }else{
        return false;
    }
 }
 const ans1 = arr.filter(filterlogic);
 console.log(ans1);