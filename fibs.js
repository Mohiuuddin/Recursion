function fibs(n){
  if(n < 0) return [];
  if(n === 0) return [0];
  if(n === 1) return [0, 1];
  let a = [0, 1];
  for(i=2; i<=n; i++){
   a.push(a[i-1] + a[i-2]);
  }
  console.log(a);
  return a;
}

fibs(8);

function fibsRec(n){
  if(n < 0) return [];
  if(n === 0) return [0];
  if( n === 1) return [0, 1];
  let b = fibsRec(n-1);
  b.push(b[b.length - 1] + b[b.length - 2]);
  // console.log(b);
  return b;
  
} 

console.log(fibsRec(6));