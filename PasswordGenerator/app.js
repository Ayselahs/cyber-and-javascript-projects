function genPass() {
  let output = document.getElementById("password");

  let chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*_-+=[]|:;,.?/~`.0123456789".split(
      "",
    );

  let lowerchars = "abcdefghijklmnopqrstuvwxyz".split("");
  let upperchars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  let numchars = "0123456789".split("");
  let symchars = "!@#$%^&*()_-+={}[]|:;<>,.?/~`.".split("");

  const required = [
    lowerchars.at(Math.random() * lowerchars.length),
    upperchars.at(Math.random() * upperchars.length),
    numchars.at(Math.random() * numchars.length),
    symchars.at(Math.random() * symchars.length),
  ];

  console.log(required);

  let passArray = [];

  for (let i = 0; i < 12; i++) {
    passArray.push(chars.at(Math.random() * chars.length));
  }
  console.log(passArray);

  let mixed = shuffle([...required, ...passArray]).join("");

  output.value = mixed;

  //console.log(output.value);
}

function copyText() {
  let copiedText = document.getElementById("password");
  copiedText.select();
  copiedText.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(copiedText.value);
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
