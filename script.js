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


// Evenet Delogation=========

//  যদি অনেকগুলো child element-এর জন্য আলাদা আলাদা event listener না দিয়ে, parent element-এ একটাই listener দাও — আর সেই event bubbling এর মাধ্যমে child কে detect করো, সেটাই হলো event delegation।

// কেন দরকার?

// ধরো, তোমার কাছে ১০০টা <li> আছে একটা <ul>-এর ভেতরে।
// প্রতিটা <li>-তে আলাদা আলাদা addEventListener দিলে performance খারাপ হবে।
// তার চেয়ে parent <ul>-এ একটাই listener দাও, কাজ হয়ে যাবে।

const items = document.getElementsByClassName("item");
// console.log(items);
// jeheto array er moto dhekte tai loop chalabo

for( const item of items){
    item.addEventListener('click' , function(){
        console.log(item);
        
    })
}

// Another way====

const heads = document.getElementsByClassName("item");
for (const item of heads) {
    item.addEventListener('click' , function(event){
        // console.log(event.target);
        //console.log(event.target.parentNode); parent k dhorbe
        event.target.parentNode.removeChild(event.target);
    })
}
