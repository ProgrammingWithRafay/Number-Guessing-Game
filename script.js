(function () {
  var MIN = 1;
  var MAX = 10;
  var MAX_ATTEMPTS = 3;

  var guessInput = document.getElementById('guessInput');
  var guessBtn = document.getElementById('guessBtn');
  var attemptsLeftEl = document.getElementById('attemptsLeft');
  var messageEl = document.getElementById('message');
  var hintEl = document.getElementById('hint');
  var logEl = document.getElementById('log');
  var restartBtn = document.getElementById('restartBtn');
  var revealBtn = document.getElementById('revealBtn');

  var secretNumber = null;
  var attemptsLeft = MAX_ATTEMPTS;
  var gameOver = false;

  function generateRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function startGame() {
    secretNumber = generateRandom(MIN, MAX);
    attemptsLeft = MAX_ATTEMPTS;
    gameOver = false;
    guessInput.value = '';
    guessInput.disabled = false;
    guessBtn.disabled = false;
    revealBtn.disabled = false;
    logEl.innerHTML = '';
    hintEl.innerHTML = '';
    attemptsLeftEl.innerHTML = attemptsLeft;
    messageEl.innerHTML = 'Make your first guess!';
    console.log('Secret (for testing):', secretNumber);
  }

  function addLog(text) {
    var node = document.createElement('div');
    node.innerHTML = text;
    logEl.appendChild(node);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function endGame(won) {
    gameOver = true;
    guessInput.disabled = true;
    guessBtn.disabled = true;
    revealBtn.disabled = true;

    if (!won) {
      messageEl.innerHTML = 'Out of attempts — you lose. The number was ' + secretNumber + '.';
      addLog('💀 Game over. Answer: ' + secretNumber);
    } else {
      addLog('🏆 You won in ' + (MAX_ATTEMPTS - attemptsLeft) + ' attempts.');
    }
  }

  function handleGuess() {
    if (gameOver) return;

    var raw = guessInput.value;
    if (raw === '') {
      messageEl.innerHTML = 'Please enter a number.';
      return;
    }

    var guess = Number(raw);
    if (Number.isNaN(guess) || guess < MIN || guess > MAX) {
      messageEl.innerHTML = 'Enter a valid number between ' + MIN + ' and ' + MAX + '.';
      return;
    }

    attemptsLeft -= 1;
    attemptsLeftEl.innerHTML = attemptsLeft;

    if (guess === secretNumber) {
      messageEl.innerHTML = 'Correct! 🎉 You guessed the number ' + secretNumber + '.';
      hintEl.innerHTML = '';
      addLog('✅ ' + guess + ' — Correct!');
      endGame(true);
      return;
    }

    var resultText = (guess > secretNumber) ? 'Too high.' : 'Too low.';
    messageEl.innerHTML = resultText;
    hintEl.innerHTML = 'Tip: try a ' + (guess > secretNumber ? 'lower' : 'higher') + ' number.';
    addLog('❌ ' + guess + ' — ' + resultText);

    if (attemptsLeft <= 0) {
      endGame(false);
    }
  }

  function revealAnswer() {
    addLog('🔎 Reveal requested: ' + secretNumber);
    messageEl.innerHTML = 'The number is ' + secretNumber + '.';
  }

  guessBtn.addEventListener('click', handleGuess);
  guessInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') handleGuess();
  });
  restartBtn.addEventListener('click', startGame);
  revealBtn.addEventListener('click', revealAnswer);

  startGame();
})();