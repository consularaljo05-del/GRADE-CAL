function calculate() {
  var a = parseFloat(document.form1.txtNum1.value);
  var b = parseFloat(document.form1.txtNum2.value);
  var c = parseFloat(document.form1.txtNum3.value);


  var result = a + b + c;
  var avg = result / 3;

  var message;
  if (avg >= 70) {
    message = "<span style='color:lightgreen; font-weight:bold;'>PASS :)</span>";
  } else {
    message = "<span style='color:red; font-weight:bold;'>FAIL :(</span>";
  }

 document.getElementById("result").innerHTML =
    "The average is: " + avg.toFixed(2) +"<br>" +
    message;
}