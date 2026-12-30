'use strict';

//document.querySelector('.message').textContent = 'Correct number!';

// DOM - (DOCUMENT OBJECT MODEL) - structured representation of html documents allows javascript to access html elements and styles to manipulate them. 

// generating a random number between 1 to 20;

let secretnum = Math.trunc(Math.random()*20)+1;

let score = 20;
let highscore = 0;
document.querySelector('.score').textContent = score;

// when we click check something should happen so how to do that that is taught here 
//document.querySelector(.'check') - this will select the check button from html file
//.addEventListener - will help us for creating desired event
// in the arguements we give ('action', function())
document.querySelector('.check').addEventListener('click',
function(){
  const guess = Number(document.querySelector('.guess').value); // stored guess button
  if(!guess){
    document.querySelector('.message').textContent = 'No Number guessed';
  }else if (guess === secretnum){
    document.querySelector('.message').textContent = 'Correct Number!';
    document.querySelector('.number').textContent = secretnum;
    if(score>highscore){
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
    document.querySelector('body').style.backgroundColor = '#60b347';
  } else if(guess !== secretnum){
     if(score>1){
    document.querySelector('.message').textContent = guess > secretnum ? 'Number too high!' : 'Number too low';
    score--;
    document.querySelector('.score').textContent = score;
    }else{
      document.querySelector('.message').textContent = 'You lose the game!';
      document.querySelector('.score').textContent = 0;
    }
  }
}
);

document.querySelector('.again').addEventListener('click', function(){
  score = 20;
  secretnum = Math.trunc(Math.random()*20)+1;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.check').value = '';
  
  document.querySelector('.score').textContent = score;
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('body').style.backgroundColor = '#252323';
})