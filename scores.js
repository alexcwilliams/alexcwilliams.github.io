// Shared by index.html (leaderboard) and score.html (score entry).

// Web app URL from the Google Apps Script deployment (see scoring/Code.gs). Empty = not connected.
var SCORE_API = "";

var MATCHES = [
  { id: "SR1",  day: "SR",  course: "Sheep Ranch",    time: "9:10",  holes: 18, a: ["Alex", "Seth"],  b: ["Mike H", "Mike T"] },
  { id: "SR2",  day: "SR",  course: "Sheep Ranch",    time: "9:20",  holes: 18, a: ["Steve", "Eric"], b: ["Deuce", "Jeff"] },
  { id: "BD1",  day: "BD",  course: "Bandon Dunes",   time: "10:20", holes: 18, a: ["Alex", "Eric"],  b: ["Mike T", "Jeff"] },
  { id: "BD2",  day: "BD",  course: "Bandon Dunes",   time: "10:30", holes: 18, a: ["Seth", "Steve"], b: ["Mike H", "Deuce"] },
  { id: "ALT1", day: "ALT", course: "Alternate Shot", time: "PM",    holes: 9,  a: ["Seth", "Eric"],  b: ["Deuce", "Jeff"], alt: true },
  { id: "ALT2", day: "ALT", course: "Alternate Shot", time: "PM",    holes: 9,  a: ["Alex", "Steve"], b: ["Mike H", "Mike T"], alt: true },
  { id: "BT1",  day: "BT",  course: "Bandon Trails",  time: "8:20",  holes: 18, a: ["Seth", "Steve"], b: ["Mike H", "Jeff"] },
  { id: "BT2",  day: "BT",  course: "Bandon Trails",  time: "8:30",  holes: 18, a: ["Alex", "Eric"],  b: ["Deuce", "Mike T"] }
];

// A hole result is one winner ("Alex", or a pair "Seth+Eric"), or two for a halve ("Alex|Mike H").
// Returns { player: points } for one result.
function holePoints(result) {
  var points = {};
  if (!result) return points;
  var sides = result.split("|");
  var each = sides.length > 1 ? 0.5 : 1;
  sides.forEach(function (side) {
    var names = side.split("+");
    names.forEach(function (name) { points[name] = (points[name] || 0) + each / names.length; });
  });
  return points;
}
