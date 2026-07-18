//CHALLENGE 1

//let fleet = ["Ship1", "Ship2","Ship3","Ship4"];
//fleet.push("Ship5");

//fleet.pop();

//fleet.unshift("ScoutShip");

//fleet.shift();

//let newFleet = fleet.slice(1,3);
//console.log(newFleet);

//let x = fleet.indexOf("Ship3");
//if (x !== -1){
  //  fleet.splice(x,1,"RepairShip");
//}
//console.log(fleet);

//CHALLENGE 2

////var windSpeed = 100;
//var waveHeight = 7;
//var fuel = 12;
//if (windSpeed>90 && fuel<20){
  //  console.log("Dock immediately");
//}
//else if (waveHeight>5 || windSpeed!==0){
  //  console.log("Slow down")
//}
//else{
  //  console.log("Full speed");
//}

//CHALENGE 3

//let enemyShips = ["Enemy1","Enemy2","Enemy3"];
//for (let i = 0;i<enemyShips.length;i++){
  //  console.log("Attack"+" "+ enemyShips[i]);
//}


//CHALLENGE 4

//let enemySquardrons = ["E1","E2","E3","E4","E5"];
//for(let i = 0;i<enemySquardrons.length;i++){
   // for (let x = 0;x<enemySquardrons[i].length;x++){
     //   console.log("Attack"+ " "+ enemySquardrons[i]);
    //}
//}

//CHALLENGE 5
//let fleet = ["Ship1", "Ship2","Ship3","Ship4"];
//let shipsSurvived = 0;
//let x = fleet.indexOf("Ship3");
//if (x !== -1){
 //   fleet.splice(x,1,"RepairShip");
//}
//for (let i =fleet.length-1;i>=0;i--){
  //  if (fleet[i]==="RepairShip"){
    //    console.log(fleet[i]+" "+"Survived");
       // shipsSurvived++;
    //}else{
      //  console.log(fleet[i]+" "+"sunk");
       // fleet.splice(i,1);
    //}
//}
//console.log("Remaining fleet:"+ " "+ fleet);
//console.log("Ships survived:"+" "+shipsSurvived);