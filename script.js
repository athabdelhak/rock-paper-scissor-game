
score = JSON.parse(localStorage.getItem('score')) || {
    wins : 0,
    losses : 0,
    ties : 0
};

updatesc();
let r_number,m_choice,user_choice,txt_sh ;
function mach_choice(){
    r_number = Math.random();
    if (r_number < 1/3){
        m_choice = "rock";

    }else if (r_number >= 1/3 &&  r_number <2/3){
        m_choice = "paper";
    } else{
        m_choice = "scissors";
    }
    if (m_choice === user_choice){
     txt_sh = 'tie.';
     score.ties++;
    } else if ((m_choice === "rock" && user_choice === "scissors") || (m_choice === "scissors" && user_choice === "paper") || (m_choice === "paper" && user_choice === "rock") ) {
        txt_sh = 'you lose';
        score.losses++;
    }else{
        txt_sh = 'you win';
        score.wins++;
    }
    localStorage.setItem('score',JSON.stringify(score));

    document.querySelector('.p1-result').innerHTML = txt_sh;
    document.querySelector('.p2-moves').innerHTML = `you <img src="${user_choice}-emoji.png" class="mov-icon">  --- computer <img src="${m_choice}-emoji.png" class="mov-icon"> `;
    updatesc();
}

function updatesc(){
    document.querySelector('.p3-score').innerHTML = `wins : ${score.wins} ; losses : ${score.losses} ; ties : ${score.ties}`;
}
