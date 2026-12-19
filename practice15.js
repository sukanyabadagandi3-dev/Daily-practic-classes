let num = 153
let sum = 0
let rem = 0 
let temp = num
while(num != 0){
    rem = num % 10;
    sum = sum + rem*rem*rem
    num =  math.floor(num/10)
}
if sum == temp){
    console.log("armstrong numbetr")
}
else{
    console.log("not armstrong number")
}



    

}
