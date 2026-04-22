function showAlert(type, message) {
  ["success", "warning", "danger"].forEach((t) => {
    const el = document.getElementById(`alert-${t}`);
    el.classList.remove("show");
    el.classList.add("d-none");
  });

  const alertEl = document.getElementById(`alert-${type}`);
  let password = document.getElementById("password").value.split("");

  alertEl.querySelector("div").textContent = message;

  alertEl.classList.remove("d-none");
  alertEl.classList.add("show");

  clearTimeout(alertEl._timer);
  alertEl._timer = setTimeout(() => {
    alertEl.classList.remove("show");
    alertEl.classList.add("d-none");
  }, 3000);
}

let lastStrength = "";

function passCheck() {
  let lowerAlpha = "abcdefghijklmnopqrstuvwxyz".split("");
  let upperAlpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  let numbers = "1234567890".split("");
  let symbols = "!@#$%^&*()_+=-/.,?:;~`[]{}|\\<>\"'".split("");
  let password = document.getElementById("password").value.split("");
  let i = 0;
  let a = 0;
  let passArray = [];
  let lowerInc = 0;
  let upperInc = 0;
  let numsInc = 0;
  let symInc = 0;

  // Test case: ASdfhtr345#^
  // TQe.=je~~q(VE([
  // VhC|O=Y[Sjg)<E.
  // ,&>z=M?m>;DyU[A
  // F#.AiBP^>&hf^P=

  //console.log(password);

  for (i = 0; i < password.length; i++) {
    //console.log("Beginning of for loop: " + password[i]);
    for (j = 0; j < lowerAlpha.length; j++) {
      if (password[i] == lowerAlpha[j]) {
        //console.log("j of for loop: " + password[i]);
        //console.log("Contains a lower alpha char" + lowerAlpha[j]);

        passArray.push(lowerAlpha[j]);
      }
    }
    for (k = 0; k < upperAlpha.length; k++) {
      if (password[i] == upperAlpha[k]) {
        //console.log("k of for loop: " + password[i]);
        //console.log("Contains a upper alpha char" + upperAlpha[k]);

        passArray.push(upperAlpha[k]);
      }
    }
    for (l = 0; l < numbers.length; l++) {
      if (password[i] == numbers[l]) {
        //console.log("l of for loop: " + password[i]);
        //console.log("Contains a number" + numbers[l]);

        passArray.push(numbers[l]);
      }
    }
    for (m = 0; m < symbols.length; m++) {
      if (password[i] == symbols[m]) {
        //console.log("m of for loop: " + password[i]);
        //console.log("Contains a symbol" + symbols[m]);

        passArray.push(symbols[m]);
      }
    }
    //console.log("End of for loop: " + password[i]);
    //console.log("End of for loop array: " + password);
  }

  //console.log("Total iterations:", i, "Array length:", passArray);
  for (b = 0; b < passArray.length; b++) {
    //console.log(b);
    for (c = 0; c < lowerAlpha.length; c++) {
      if (passArray[b] == lowerAlpha[c]) {
        //console.log("The array is ", passArray[b], "The lower alpha char is " + lowerAlpha[c],);
        lowerInc++;
        //console.log(lowerInc);
      }
    }
    for (d = 0; d < upperAlpha.length; d++) {
      if (passArray[b] == upperAlpha[d]) {
        //console.log("The array is ",passArray[b],"The upper alpha char is " + upperAlpha[d],);
        upperInc++;
        //console.log(upperInc);
      }
    }
    for (e = 0; e < numbers.length; e++) {
      if (passArray[b] == numbers[e]) {
        //console.log("The array is ",passArray[b],"The number is " + numbers[f],);
        numsInc++;
        //console.log(numsInc);
      }
    }
    for (f = 0; f < symbols.length; f++) {
      if (passArray[b] == symbols[f]) {
        //console.log("The array is ",passArray[b],"The symbol is " + symbols[f],);
        symInc++;
        //console.log(symInc);
      }
    }
  }

  // Show how long to crack password
  let crackedPass = document.getElementById("password").value;
  const result = zxcvbn(crackedPass);

  //Strength Finder
  let strength = "";
  if (result.score <= 2) {
    strength = "weak";
  } else if (result.score <= 3) {
    strength = "medium";
  } else {
    strength = "strong";
  }
  console.log("Result: ", result);

  // Show how long to crack password
  const crackTime =
    result.crack_times_display.offline_slow_hashing_1e4_per_second;
  console.log("Crack Time: ", crackTime);
  document.getElementById("crack-time").textContent = crackTime;

  if (strength !== lastStrength) {
    if (strength === "weak") {
      showAlert("danger", "Weak password - try adding more characters.");
    } else if (strength === "medium") {
      showAlert("warning", "Medium strength - try adding numbers and symbols.");
    } else {
      showAlert("success", "Strong password!");
    }
  }

  document.getElementById("lowerchars").innerHTML = "Lower Alpha: " + lowerInc;
  document.getElementById("upperchars").innerHTML = "Upper Alpha: " + upperInc;
  document.getElementById("nums").innerHTML = "Numbers: " + numsInc;
  document.getElementById("symbols").innerHTML = "Symbols: " + symInc;

  console.log(document.getElementById("lowerchars").innerHTML);
  console.log(document.getElementById("upperchars").innerHTML);
  console.log(document.getElementById("nums").innerHTML);
  console.log(document.getElementById("symbols").innerHTML);

  passArray = [];
}
