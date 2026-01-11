function splitJobCharacters(str) {
  let temp = str.split(",");
  let result = [];

  for (let i = 0; i < temp.length; i++) {
    let pair = temp[i].split("-");

    result.push(pair[0]);
    result.push(pair[1]);
  }
  return result;
}

function reverseJobCharacters(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 1) {
      let reversed = "";

      for (let j = arr[i].length - 1; j >= 0; j--) {
        reversed += arr[i][j];
      }

      result.push(reversed);
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

function decryptJobCharacters(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 1) {
      let decrypted = "";

      for (let j = 0; j < arr[i].length; j++) {
        let code = arr[i].charCodeAt(j);

        if (code === 97) {
          decrypted += "z";
        } else {
          decrypted += String.fromCharCode(code - 1);
        }
      }

      result.push(decrypted);
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

function makingDreamTeam(arr) {
  let team = [];

  for (let i = 0; i < arr.length; i += 2) {
    team.push([arr[i], arr[i + 1]]);
  }

  return team;
}

function startUpMatchMaking(str) {
  let split = splitJobCharacters(str);
  let reversed = reverseJobCharacters(split);
  let decrypted = decryptJobCharacters(reversed);
  let team = makingDreamTeam(decrypted);

  if (team.length < 3) {
    return "Minimum 3 members in the team";
  }

  let hustler = false;
  let hipster = false;
  let hacker = false;

  for (let i = 0; i < team.length; i++) {
    if (team[i][1] === "hustler") hustler = true;
    if (team[i][1] === "hipster") hipster = true;
    if (team[i][1] === "hacker") hacker = true;
  }
  if (hustler && hipster && hacker) {
    return "Match your Dream Start-Up Team";
  } else {
    return "The job composition in the team is not suitable";
  }
}

console.log(startUpMatchMaking("idaz-sfmutvi,anggara-sfutqji,fika-sfldbi"));
// Match your Dream Start-Up Team
console.log(
  startUpMatchMaking(
    "eko-sfldbi,fajrin-sfmutvi,abdullah-sfutqji,anggara-sfutqji"
  )
);
// Match your Dream Start-Up Team
console.log(
  startUpMatchMaking(
    "abdullah-sfldbi,fajrin-sfmutvi,samir-sfldbi,eko-sfmutvi,basil-sfmutvi"
  )
);
// The job composition in the team is not suitable
console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji,eko-sfmutvi"));
// The job composition in the team is not suitable
console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji"));
// Minimum 3 members in the team
