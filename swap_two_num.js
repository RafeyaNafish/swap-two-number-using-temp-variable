function swap_two_num(a,b){
    let temp=a;
    a=b;
    b=temp;
    return [a,b]
}
console.log(swap_two_num(4,7))