function getLocation() {

  if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(showPosition);

  } else {

    alert("Location not supported");

  }

}

function showPosition(position) {

  let latitude = position.coords.latitude;
  let longitude = position.coords.longitude;

  document.getElementById("locationText").innerHTML =
    "Latitude: " + latitude + "<br>Longitude: " + longitude;

  localStorage.setItem("location", latitude + "," + longitude);

}
