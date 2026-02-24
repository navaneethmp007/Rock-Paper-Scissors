 // const score = {
        //     wins : 0,
        //     losses : 0,
        //     ties : 0
        // };
        let score = JSON.parse(localStorage.getItem('score')); // this takes values from local storage from pre game and load it insted of settng the score to zero always
            if(score===null){// if we removed the score from local storge after resetting
               score = {
                  wins : 0,
                 losses : 0,
                 ties : 0
               };
            }

            
            UpdateScoreElement();

          let computermove = '';
          
           function game(x){

                  pickrandom();

                  let result='';

                  if(x === 'rock'){ 
                    if(computermove === 'rock') result = 'its tie';
                    else if(computermove==='paper') result = 'you loose';
                    else result = 'you win';
                  } 

                  else if(x === 'paper'){
                    if(computermove === 'rock') result = 'you win';
                    else if(computermove==='paper') result = 'tie';
                    else result = 'you loose';
                  }

                  else {
                    if(computermove === 'rock') result = 'you loose';
                    else if(computermove==='paper') result = 'you win';
                    else result = 'tie';
                  }

        if(result=== 'you win') score.wins += 1;  
        else if(result ==='you loose') score.losses += 1;
        else score.ties += 1;

        localStorage.setItem('score',JSON.stringify(score));

         UpdateScoreElement();
         document.querySelector('.js-result').innerHTML = result;
        document.querySelector('.js-moves').innerHTML = `You <img src="Rock Paper Scissors_files/${x}-emoji.png" class="move-icon"><img src="Rock Paper Scissors_files/${computermove}-emoji.png"class="move-icon">Computer`;
          } 
          function UpdateScoreElement(){
            document.querySelector('.js-score').innerHTML = `Wins : ${score.wins}, Losses : ${score.losses}, Ties : ${score.ties}`;
          }

          function pickrandom(){
              const number = Math.random();
         
            if(number >=0 && number<(1/3)) computermove = 'rock';
            else if(number>= (1/3) && number < (2/3)) computermove = 'paper';
            else computermove = 'scissors';
          }
         