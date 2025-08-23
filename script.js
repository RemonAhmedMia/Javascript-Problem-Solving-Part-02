document.getElementById("parent").addEventListener("click", function () {
    console.log("Parent Div Clicked");
  });

  document.getElementById("child").addEventListener("click", function () {
    console.log("Child Div Clicked");
  });

  document.getElementById("btn").addEventListener("click", function () {
    console.log("Button Clicked");
  });


//   Event প্রথমে Button-এ ফায়ার হলো, তারপর তার parent child div-এ গেলো, সবশেষে parent div-এ গেলো।
// এটাই হলো Event Bubbling।



// ***যদি বাবলিং বন্ধ করতে=============
// তাহলে event.stopPropagation() ব্যবহার করতে হবে।

document.getElementById("btn").addEventListener("click", function (e) {
  console.log("Button Clicked");
  e.stopPropagation(); // আর উপরে যাবে না
});

// এবার button এ ক্লিক করলে শুধু:Button Clicked