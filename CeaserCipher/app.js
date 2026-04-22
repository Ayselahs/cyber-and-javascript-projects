function encodeText() {
  let text = document.getElementById("plaintext").value.split("");
  let cipher = [];
  let lowerAlpha = "abcdefghijklmnopqrstuvwxyz".split("");
  let upperAlpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  let spaces = document.getElementById("plaintext").value.match(/ /g);
  console.log(spaces);

  console.log(text);
  let l;

  for (i = 0; i < text.length; i++) {
    console.log("text: " + text[i]);
    if (text[i] == " ") {
      k = text[i];
      cipher.push(k);
      console.log(k);
    }
    for (j = 0; j < lowerAlpha.length - 1; j++) {
      console.log("alpha: " + lowerAlpha[j]);
      if (text[i] == lowerAlpha[j]) {
        l = text[i];
        l = lowerAlpha[(j + 7) % 26];
        cipher.push(l);
        console.log(l);
      }
    }

    for (k = 0; k < upperAlpha.length - 1; k++) {
      if (text[i] == upperAlpha[k]) {
        l = text[i];
        l = upperAlpha[(k + 7) % 26];
        cipher.push(l);
        console.log(l);
      }
    }
  }

  document.getElementById("ciphertext").innerHTML = cipher.join("");
}
