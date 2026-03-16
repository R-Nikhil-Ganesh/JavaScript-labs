 

const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};
function updateRecords(records, id, prop, value) {
  if (value.length === 0) {
    delete records[id][prop];
  }
  else if (prop != "tracks" && value.length != 0) {
    records[id][prop] = value;
  }
  else if (prop == "tracks" && value.length != 0 && (records[id].hasOwnProperty("tracks")==false)) {
    records[id][prop] = [];
    records[id][prop].push(value);
  }
  else if (prop == "tracks" && value.length != 0 && records[id].hasOwnProperty("tracks")) {
    records[id][prop].push(value);
  }
  return records;
}

console.log(updateRecords(recordCollection, 5439, "tracks", "Take a Chance on Me"));

console.log(updateRecords(recordCollection, 2468, "tracks", "Free"));

 

