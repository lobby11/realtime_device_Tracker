const e = require("express");

const socket = io();
// conneciton req to server
if (navigator.geolocation) {
    navigator.geolocation.watchPosition((position)=>{
      const { latitude, longitude } = position.coords;
      socket.emit('send-location', { latitude, longitude },(error)=>{
        console.error(error);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000
      }
    );
    })
     
}
L.map('mmap').setView([0, 0], 10); //latitude, longitude, zoom level
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' ,{
    attribution: 'openstreetmap',
}).addTo(map);
const marker = {}
socket.on("location-update",({data})=>
{
const {id, latitude, longitude} = data;
map.setView([latitude, longitude], 15);
// update the marker position for the user
if(markers[id]){
    markers[id].setLatLng([latitude, longitude]);
}
    // if marker already exists update the position
    else{
        markers[id] = L.marker([latitude, longitude]).addTo(map);
    }
}


)

socket.on('user-disconnected', (id) => {
  if (markers[id]) {
    map.removeLayer(markers[id]);
    delete markers[id];
  }
})