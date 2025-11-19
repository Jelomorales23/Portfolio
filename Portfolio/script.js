document.getElementById("subscribeForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if(name && email){
    alert(`Thank you, ${name}! You have subscribed with ${email}.`);
    this.reset();
  } else {
    alert("Please fill in both fields.");
  }
});
