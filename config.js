// ---------------------------------------------------------------
// Settings for your household app.
//
// 1. Leave the Firebase values empty ("") to run in DEMO MODE
//    (your list is saved on this device only). Good for trying it out.
// 2. To share the list between two phones, follow SETUP.md, then
//    paste the values Firebase gives you between the quotes below.
// ---------------------------------------------------------------
window.APP_CONFIG = {
  householdName: "Home Supplies",   // shown at the top of the app

  // Stores you shop at, in the order you want them listed.
  // You can also add a new store any time from inside the app (Pantry > tap an item).
  stores: ["PriceSmart", "La Montana", "Exito"],

  firebase: {
    apiKey: "AIzaSyDL8LuPx_PAFj0tG6b8UoVq6ecCueuGQg8",
    authDomain: "household-inventory-3323d.firebaseapp.com",
    projectId: "household-inventory-3323d",
    storageBucket: "household-inventory-3323d.firebasestorage.app",
    messagingSenderId: "1040732037041",
    appId: "1:1040732037041:web:d79c894d84502703eea790"
  }
};
