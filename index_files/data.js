
js const LEAGUE = { name: "New Velocity Racing League", shortName: "NVRL", season: "Season 1", intro: "Weekly competitive sim racing for drivers who live for clean overtakes and hard fought podiums.", joinText: "Want a seat on the grid? Join our Discord, attend a practice session and apply for a spot. All skill levels are welcome, but clean racing is a must.", discord: "https://discord.gg/ph33JhC3Z", raceDay: "Sundays", raceTime: "20:00 UTC",

drivers: [
  { name: "NVR_Maverick",     team: "NVR" },
  { name: "SCR Asgard",       team: "SCR" },
  { name: "NVR_CrowAtian",    team: "NVR" },
  { name: "SimEon 17",        team: "Independent" },
  { name: "Spider-Pig",       team: "Independent" },
  { name: "VIP_Doodlebob",    team: "VIP" },
  { name: "ElKochiCoach",     team: "Independent" },
  { name: "Ben Brown PSVR2",  team: "Independent" },
  { name: "ÍćÉmÁń",           team: "Independent" },
  { name: "SHREDDA84",        team: "Independent" },
  { name: "UNKNOWN DRIVER",   team: "Independent" }
],

races: [
  {
    track: "Circuit Gilles-Villeneuve", short: "Canada", country: "Canada",
    laps: 29, conditions: "Dry", date: "2026-12-18",
    results: [
      ["NVR_Maverick",    "-", "1:36.809", "47:40.818"],
      ["SCR Asgard",      "-", "1:36.609", "+6.701"],
      ["NVR_CrowAtian",   "-", "1:36.667", "+10.996"],
      ["SimEon 17",       "-", "1:36.821", "+17.887"],
      ["Spider-Pig",      "-", "1:36.662", "+39.233"],
      ["VIP_Doodlebob",   "-", "1:36.646", "+39.652"],
      ["ElKochiCoach",    "-", "1:37.478", "+51.398"],
      ["Ben Brown PSVR2", "-", "1:38.591", "+1:15.249"],
      ["ÍćÉmÁń",          "-", "1:38.097", "+1:19.306"],
      ["SHREDDA84",       "-", "1:39.700", "+1:30.500"],
      ["UNKNOWN DRIVER",  "-", "1:37.890", "DNF"]
    ]
  }
]                    
// Points for 1st, 2nd, 3rd... (F1 style). Set fastestLapPoint to 1 if you give a bonus point. points: [25, 18, 15, 12, 10, 8, 6, 4], fastestLapPoint: 0,

// Add every driver once, spelled exactly as in the results below. drivers: [ { name: "Maxime Duval", team: "Scuderia Nova" }, { name: "Lena Kowalski", team: "Polar Motorsport" }, { name: "Jun Takeda", team: "Rising Sun Racing" }, { name: "Tomás Herrera", team: "Scuderia Nova" }, { name: "Sofia Rinaldi", team: "Velocità GP" }, { name: "Oliver Grant", team: "Union Jack Racing" }, { name: "Erik Lindqvist",team: "Polar Motorsport" }, { name: "Priya Nair", team: "Velocità GP" } ],

// One block per round. A round with results is "Completed". // The first round without results is "Next race". // Result rows are: [driver, grid position, fastest lap, race time or gap] // List rows in FINISHING ORDER. Grid position 1 = pole. Standings, pole and FL badges are automatic. races: [ { track: "Monza", short: "Monza", country: "Italy", laps: 20, conditions: "Dry", date: "2026-12-06", results: [ ["Maxime Duval", 1, "1:36.912", "31:42.118"], ["Lena Kowalski", 3, "1:36.540", "+1.204"], ["Tomás Herrera", 2, "1:37.021", "+3.871"], ["Jun Takeda", 5, "1:37.188", "+6.502"], ["Sofia Rinaldi", 4, "1:37.402", "+9.340"], ["Oliver Grant", 6, "1:37.655", "+12.775"], ["Priya Nair", 8, "1:38.020", "+18.060"], ["Erik Lindqvist", 7, "1:38.330", "+24.913"] ] }, { track: "Spa-Francorchamps", short: "Spa", country: "Belgium", laps: 15, conditions: "Wet", date: "2026-12-13", results: [ ["Lena Kowalski", 2, "2:18.340", "38:15.507"], ["Jun Takeda", 1, "2:18.115", "+0.932"], ["Maxime Duval", 3, "2:18.902", "+2.418"], ["Sofia Rinaldi", 4, "2:19.450", "+7.256"], ["Tomás Herrera", 6, "2:19.700", "+10.144"], ["Erik Lindqvist", 5, "2:20.110", "+15.689"], ["Oliver Grant", 7, "2:20.560", "+21.302"], ["Priya Nair", 8, "2:21.300", "+1 lap"] ] }, { track: "Silverstone", short: "Silverstone", country: "United Kingdom", laps: 18, date: "2026-12-20" }, { track: "Red Bull Ring", short: "Red Bull Ring", country: "Austria", laps: 25, date: "2027-01-03" }, { track: "Zandvoort", short: "Zandvoort", country: "Netherlands", laps: 22, date: "2027-01-10" }, { track: "Yas Marina", short: "Yas Marina", country: "Abu Dhabi", laps: 16, date: "2027-01-17" } ] };
