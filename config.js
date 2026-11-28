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
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  }
};
