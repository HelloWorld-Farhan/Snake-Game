// Game Constants and Variables.
let inputdir = {x:0,y:0};
const foodsound = new Audio('https://www.zapsplat.com/wp-content/uploads/2015/sound-effects-14566/zapsplat_animals_snake_lunge_14694.mp3');
const gameoversound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-player-losing-or-failing-2042.mp3');
const movesound = new Audio ('https://assets.mixkit.co/sfx/preview/mixkit-explainer-video-game-alert-sweep-236.mp3');
const musicsound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-game-level-music-689.mp3');
let speed = 12;
let lastPaintTime =0;
let score =0;
let snakeArr = [
    {x: 13, y:15}
]
food = {x: 6, y:7};
// Game Functions.
function main(ctime) {
    window.requestAnimationFrame(main);
    // console.log(ctime);
    if((ctime-lastPaintTime)/1000 < 1/speed){
        return;
    };
    lastPaintTime = ctime;
    gameEngine();
}
function isCollide(snake) {
    // if you bump into yourself.
   for (let i = 1; i < snakeArr.length; i++) {
      if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
          return true;
      }
      // if you bump into the wall.
    }
     if (snake[0].x >= 18 || snake[0].x <=0  ) {
           return true;
       }
       if (snake[0].y >= 18 || snake[0].y <=0  ) {
        return true;
    }
    
   
}

function gameEngine() {
    // part1 : Updating the Snake Array and food.
    if (isCollide(snakeArr)) {
        gameoversound.play();
        musicsound.pause();
        inputdir = {x:0 , y:0}
        alert("......GAME OVER......");
        snakeArr = [{x: 13, y: 15}];
        musicsound.play();
        score = 0;
        scorebox.innerHTML = "Score :" + 0;
        }
    // // if ypu eaten the food, increament the score and regenerate the food.
    if(snakeArr[0].y === food.y && snakeArr[0].x === food.x){
        foodsound.play();
        score += 1;
        if(score>hiscoreval){
            hiscoreval = score;
            localStorage.setItem('hiscore',JSON.stringify(hiscoreval));
            highscorebox.innerHTML = "High Score :" + hiscoreval;  
        }
        scorebox.innerHTML = "score :" + score;
        snakeArr.unshift({x:snakeArr[0].x+ inputdir.x, y:snakeArr[0].y+ inputdir.y })
        let a = 2;
        let b = 16;
        food = {x: Math.round(a +(b-a)*Math.random()),y: Math.round(a +(b-a)*Math.random())}
    }
    for (let i = snakeArr.length-2; i>=0; i--) {
        snakeArr[i+1]={...snakeArr[i]};
    }
    snakeArr[0].x += inputdir.x;
    snakeArr[0].y += inputdir.y;

    // part2 : Display the Snake and Food. 
    // Display the Snake.
    board.innerHTML = "";
    snakeArr.forEach((e, index)=>{
        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        if(index == 0){
            snakeElement.classList.add('head');
        }
        else{
            snakeElement.classList.add('snake');
        }
        board.appendChild(snakeElement);
    })
    // Display the Food.
    foodElement = document.createElement('div');
        foodElement.style.gridRowStart = food.y;
        foodElement.style.gridColumnStart = food.x;
        foodElement.classList.add('food');
        board.appendChild(foodElement);

}











 // Main Logic Starts here.
 let hiscore = localStorage.getItem('hiscore')
 if(hiscore === null){
     hiscoreval = 0;
     localStorage.setItem('hiscore',JSON.stringify(hiscoreval));
 }
 else{
    hiscoreval = JSON.parse(hiscore);
    highscorebox.innerHTML = "High Score :" + hiscoreval;
} 
window.requestAnimationFrame(main);
window.addEventListener('keydown', e =>{
     inputdir = {x:0 ,y:1};
     movesound.play();
     switch (e.key) {

         case "ArrowUp":
             console.log("ArrowUp")
             inputdir.x = 0;
             inputdir.y = -1;
             break;

        case "ArrowDown":
             console.log("ArrowDown")
             inputdir.x = 0;
             inputdir.y = 1;
             break;

        case "ArrowLeft":
             console.log("ArrowLeft")
             inputdir.x = -1;
             inputdir.y = 0;
             break;

        case "ArrowRight":
                console.log("ArrowRight")
                inputdir.x = 1;
                inputdir.y = 0;
                break;
     
         default:
             break;
     }
})