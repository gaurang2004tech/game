let userScore = 0;
let computerScore = 0;

// select only the choice elements that have an id (rock, paper, scissors)
const choices = document.querySelectorAll(".choice[id]");
const msg = document.querySelector("#msg");
const computerChoiceImg = document.querySelector('#computer-choice-img');

const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");
const resetBtn = document.querySelector('#reset-btn');
const saveBtn = document.querySelector('#save-btn');
const signinBtn = document.querySelector('#signin-btn');
const signoutBtn = document.querySelector('#signout-btn');
const userInfo = document.querySelector('#user-info');

// helper to clear selection highlights
const clearSelections = () => {
    choices.forEach(c => c.classList.remove('selected','computer-picked'));
    if (computerChoiceImg) { computerChoiceImg.src = ''; computerChoiceImg.alt = ''; }
}


const genComputerChoices = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}


const drawGame = () => {    
    // make sure the tie message is visible (explicit color)
    msg.innerText = "It's a Tie!";
    msg.style.color = "#f8fafc";
    msg.classList.add('msg-animate');
    setTimeout(()=> msg.classList.remove('msg-animate'), 350);
 };

const showWinner = (userwin) => {
    if(userwin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you wins!");
        msg.innerText = "You Win!";
        msg.style.color = "#9ae6b4";
        // flash user's score
        userScorePara.classList.add('flash');
        setTimeout(()=> userScorePara.classList.remove('flash'), 520);
    }else{
        computerScore++;
        computerScorePara.innerText = computerScore;
        msg.innerText = "You Lose!";
        msg.style.color = "#fb7185";
        // flash computer's score
        computerScorePara.classList.add('flash');
        setTimeout(()=> computerScorePara.classList.remove('flash'), 520);
    }
    msg.classList.add('msg-animate');
    setTimeout(()=> msg.classList.remove('msg-animate'), 350);
};

let locked = false; // prevent double input while a round resolves

const playGame = (userChoice) => {
    if (locked) return; // ignore inputs while animating
    locked = true;

    // user selection highlight
    clearSelections();
    const userEl = document.getElementById(userChoice);
    if (userEl) userEl.classList.add('selected');

    // Generate computer choice;
    const computerChoice = genComputerChoices();
    // show computer choice image
    if (computerChoiceImg) {
        computerChoiceImg.src = `./images/${computerChoice}.png`;
        computerChoiceImg.alt = computerChoice;
    }

    // briefly highlight the matching choice for computer
    const compEl = document.getElementById(computerChoice);
    if (compEl) compEl.classList.add('computer-picked');

    // Wait a moment so user sees choices and highlight, then reveal result
    setTimeout(() => {
        if(userChoice === computerChoice) {
            drawGame();
            locked = false;
            return;
        }

        let userWins = true;
        if(userChoice === "rock"){
            userWins = computerChoice ==="paper" ? false : true;
        }else if(userChoice === "paper"){
            userWins = computerChoice ==="scissors" ? false : true;
        }else{
            userWins = computerChoice ==="rock" ? false : true;
        }
        showWinner(userWins);
        locked = false;
    }, 620);
 };

choices.forEach((choice )=> {
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
    // allow Enter / Space to activate the focused card
    choice.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar'){
            e.preventDefault();
            const userChoice = choice.getAttribute('id');
            playGame(userChoice);
        }
    });
});

// reset button handler
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        userScore = 0; computerScore = 0;
        userScorePara.innerText = userScore;
        computerScorePara.innerText = computerScore;
        msg.innerText = 'Make your move!';
        msg.style.color = '#e6eef8';
        clearSelections();
    });
}

// --- Supabase Auth integration ---
function updateAuthUI(user) {
    if (!user) {
        if (userInfo) userInfo.innerText = 'Not signed in';
        if (signinBtn) signinBtn.style.display = '';
        if (signoutBtn) signoutBtn.style.display = 'none';
    } else {
        const display = user.email || (user.user_metadata && user.user_metadata.full_name) || user.id;
        if (userInfo) userInfo.innerText = `Signed in as ${display}`;
        if (signinBtn) signinBtn.style.display = 'none';
        if (signoutBtn) signoutBtn.style.display = '';
    }
}

async function signInWithEmail() {
    if (!window.supabaseClient) {
        alert('Supabase is not configured. Open supabase-init.js and add your project URL and anon key.');
        return;
    }

    const email = prompt('Enter your email for a magic link sign-in:');
    if (!email) return;

    try {
        const { data, error } = await window.supabaseClient.auth.signInWithOtp({ email });
        if (error) {
            console.error('Sign in error', error);
            alert('Sign-in failed: ' + (error.message || JSON.stringify(error)));
            return;
        }
        // Supabase returns a message — inform user to check email
        alert('Magic link sent to ' + email + '. Please check your inbox to sign in.');
    } catch (err) {
        console.error(err);
        alert('Unexpected error during sign-in. See console.');
    }
}

async function signOut() {
    if (!window.supabaseClient) return;
    try {
        await window.supabaseClient.auth.signOut();
        // onAuthStateChange will update UI
    } catch (err) {
        console.error('Sign out error', err);
        alert('Sign-out failed. See console for details.');
    }
}

// wire up buttons
if (signinBtn) signinBtn.addEventListener('click', signInWithEmail);
if (signoutBtn) signoutBtn.addEventListener('click', signOut);

// initialize auth state if supabase client exists
if (window.supabaseClient) {
    // get current user
    window.supabaseClient.auth.getUser().then(({ data, error }) => {
        if (data && data.user) updateAuthUI(data.user);
        else updateAuthUI(null);
    }).catch(() => updateAuthUI(null));

    // listen for auth changes (magic link sign-in will trigger this)
    window.supabaseClient.auth.onAuthStateChange((event, session) => {
        // session may contain access_token and user
        const user = session && session.user ? session.user : null;
        updateAuthUI(user);
    });
} else {
    // supabase client not ready yet — attempt to update UI to signed-out
    updateAuthUI(null);
}

// Save score to Supabase leaderboard
async function saveScore(username) {
    if (!window.supabaseClient) {
        alert('Supabase is not configured. Open supabase-init.js and add your project URL and anon key.');
        return;
    }

    const payload = {
        username: username || 'Anonymous',
        user_score: userScore,
        computer_score: computerScore,
        result: userScore > computerScore ? 'user' : userScore < computerScore ? 'computer' : 'tie'
    };

    try {
        const { data, error } = await window.supabaseClient
            .from('leaderboard')
            .insert([payload])
            .select();

        if (error) {
            console.error('Supabase insert error', error);
            alert('Failed to save score: ' + (error.message || JSON.stringify(error)));
            return;
        }

        alert('Score saved. Thanks!');
    } catch (err) {
        console.error(err);
        alert('Unexpected error while saving score. See console for details.');
    }
}

if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
        const name = prompt('Enter your name to save the score (leave empty for Anonymous):');
        if (name === null) return; // user cancelled
        await saveScore(name && name.trim() ? name.trim() : 'Anonymous');
    });
}



