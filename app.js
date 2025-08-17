function processing(){let getValue = document.getElementById('input').value;
   
    // first we convert getValues in array by split
    getValue = getValue.split(' ');
    console.log(getValue);
    let minimum = getValue[0];
    for(let i = 0;i < getValue.length; i++){if(getValue[i] < minimum){minimum = getValue[i]}}
    document.getElementById('display').innerHTML = minimum;
}