function mergeSort(n){
  if(Array.isArray(n)){
    if(n.length <= 1) return n;
    const mid = Math.floor(n.length / 2);
    const left = n.slice(0, mid);
    const right = n.slice(mid);
    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);
    
    return merge(sortedLeft, sortedRight);
    
  }
}

function merge(left, right){
  const result = [];
  let i = 0, j = 0;
  while(i < left.length && j < right.length){
    if(left[i] <= right[j]){
      result.push(left[i++]);
    } else{
      result.push(right[j++]);
    }
    
  }
 
  while(i < left.length) result.push(left[i++]);
  while(j < right.length) result.push(right[j++]);
  console.log(result);
  return result;
  
} 

mergeSort([0, 5, 8, 44, 86, 0, 7, 3, 7, 5, 8]);