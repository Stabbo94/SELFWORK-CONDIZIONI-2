let temperatura = 30;

//if else
if (temperatura >= 30){
console.log('Lu mare, lu sole, lu ientu');
} else if (temperatura < 30 && temperatura >= 20){
  console.log('Mi dia una Peroni sudata');  
} else if (temperatura < 20 && temperatura >= 0){
  console.log('Non ci sono più le mezze stagioni');  
} else if (temperatura < 0 && temperatura >= -10){
  console.log('Non è tanto il freddo quanto la umidità');  
} else {
  console.log('Copriti... ancora ti raffreddi');  
}

//switch
switch(true){
    case temperatura >= 30:
    console.log('Lu mare, lu sole, lu ientu');
    break; 
    
    case temperatura < 30 && temperatura >= 20:
    console.log('Mi dia una Peroni sudata');
    break;

    case temperatura < 20 && temperatura >= 0:
    console.log('Non ci sono più le mezze stagioni');
    break;

    case temperatura < 0 && temperatura >= -10:
    console.log('Non è tanto il freddo quanto la umidità');
    break;
       
    default:
    console.log('Copriti... ancora ti raffreddi');
    break;
        
}

























